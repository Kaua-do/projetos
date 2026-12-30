import { useState, useEffect, useRef } from "react"
import { UsuarioContext } from "./UsuarioContext"
import {
    requisicaoAPI,
    configurarRenovacao
} from "../services/api"

export function UsuarioProvider({ children }) {
    const [usuario, setUsuario] = useState(null)
    const [token, setToken] = useState(() => {
        const dados = localStorage.getItem("token")

        if (!dados) {
            return null
        }

        try {
            const resposta = JSON.parse(dados)

            if (resposta && typeof resposta === "string" && resposta.trim()) {
                return resposta
            } else {
                localStorage.removeItem("token")
                return null
            }
        } catch {
            localStorage.removeItem("token")
            return null
        }
    })

    const [refreshToken, setRefreshToken] = useState(() => {
        const dados = localStorage.getItem("refresh_token")

        if (!dados) {
            return null
        }

        try {
            const resposta = JSON.parse(dados)

            if (resposta && typeof resposta === "string" && resposta.trim()) {
                return resposta
            } else {
                localStorage.removeItem("refresh_token")
                return null
            }
        } catch {
            localStorage.removeItem("refresh_token")
            return null
        }
    })


    const [carregandoSessao, setCarregandoSessao] = useState(true)
    const authController = useRef(null)
    const [avisoExpiracao, setAvisoExpiracao] = useState(false)
    const [sessaoExpirada, setSessaoExpirada] = useState(false)

    const sessaoRef = useRef(0)

    useEffect(() => {
        configurarRenovacao(
            refreshToken,

            // Callback para atualizar os tokens
            (novoAccessToken, novoRefreshToken) => {
                setToken(novoAccessToken)
                setRefreshToken(novoRefreshToken)
                setSessaoExpirada(false)
            },

            // Callback caso a renovação falhe
            () => {
                sessaoRef.current++

                authController.current?.abort()
                authController.current = null

                setUsuario(null)
                setToken(null)
                setRefreshToken(null)
                setSessaoExpirada(true)

                setCarregandoSessao(false)
            }
        )
    }, [refreshToken])


    useEffect(() => {
        if (token && typeof token === "string" && token.trim()) {
            localStorage.setItem("token", JSON.stringify(token))
        } else {
            localStorage.removeItem("token")
        }
    }, [token])


    useEffect(() => {
        if (
            refreshToken &&
            typeof refreshToken === "string" &&
            refreshToken.trim()
        ) {
            localStorage.setItem(
                "refresh_token",
                JSON.stringify(refreshToken)
            )
        } else {
            localStorage.removeItem("refresh_token")
        }
    }, [refreshToken])


    useEffect(() => {
        let ativo = true
        
        const sessaoAtual = sessaoRef.current

        const controller = new AbortController()

        authController.current = controller

        async function verificarSessao() {
            if (!token) {
                setCarregandoSessao(false)
                return
            }

            try {
                const dadosUsuario = await requisicaoAPI({
                    endpoint: "/usuarios/me",
                    metodo: "GET",
                    token,
                    signal: controller.signal
                })

                if (ativo && authController.current === controller && sessaoAtual === sessaoRef.current) {
                    setUsuario(dadosUsuario)
                }
            } catch (erro) {
                if (
                    ativo &&
                    authController.current === controller &&
                    erro.name !== "AbortError" && sessaoAtual === sessaoRef.current
                ) {
                    setToken(null)
                    setUsuario(null)
                }
            } finally {
                if (ativo && authController.current === controller && sessaoAtual === sessaoRef.current) {
                    setCarregandoSessao(false)
                    authController.current = null
                }
            }
        }

        verificarSessao()

        return () => {
            ativo = false
            controller.abort()

            if (authController.current === controller) {
                authController.current = null
            }
        }
    }, [])

    useEffect(() => {
        if (!token) {
            setAvisoExpiracao(false)
            return
        }

        const tempoRestante = calcularTempoRestante(token)

        if (tempoRestante === null) {
            setAvisoExpiracao(false)
            setSessaoExpirada(true)
            return
        }

        const tempoAviso = tempoRestante - (5 * 60 * 1000)
        let temporizadorAviso = null

        if (tempoAviso <= 0) {
            setAvisoExpiracao(true)
        } else {
            temporizadorAviso = setTimeout(() => {
                setAvisoExpiracao(true)
            }, tempoAviso)
        }

        const temporizadorExpiracao = setTimeout(() => {
            setSessaoExpirada(true)
        }, tempoRestante)

        return () => {
            clearTimeout(temporizadorAviso)
            clearTimeout(temporizadorExpiracao)
        }
    }, [token])

    async function CadastrarUsuario(nome, email, senha) {
        setCadastroErro("")
        setCadastroSucesso("")

        try {
            const resposta = await requisicaoAPI({
                endpoint: "/auth/register",
                metodo: "POST",
                dados: {
                    nome,
                    email,
                    senha
                }
            })

            setCadastroSucesso(resposta.mensagem)

            return resposta
        } catch (erro) {
            setCadastroErro(erro.message)
        }
    }

    async function Login(email, senha) {
        sessaoRef.current++

        setLoginErro("")
        setSessaoExpirada(false)

        authController.current?.abort()

        const controller = new AbortController()
        authController.current = controller

        try {
            const resposta = await requisicaoAPI({
                endpoint: "/auth/login",
                metodo: "POST",
                dados: {
                    username: email,
                    password: senha
                },
                formulario: true,
                signal: controller.signal
            })

            const dadosUsuario = await requisicaoAPI({
                endpoint: "/usuarios/me",
                metodo: "GET",
                token: resposta.access_token,
                signal: controller.signal
            })

            if (authController.current !== controller) {
                return false
            }

            setToken(resposta.access_token)
            setRefreshToken(resposta.refresh_token)
            setUsuario(dadosUsuario)

            setCarregandoSessao(false)

            return true
        } catch (erro) {
            if (erro.name === "AbortError") {
                return false
            }

            if (authController.current === controller) {
                setToken(null)
                setUsuario(null)
                setLoginErro(erro.message)
            }

            return false
        } finally {
            if (authController.current === controller) {
                authController.current = null
            }
        }
    }

    function Logout() {
        sessaoRef.current++

        authController.current?.abort()
        authController.current = null

        setUsuario(null)
        setToken(null)
        setRefreshToken(null)
    }

    const [loginErro, setLoginErro] = useState("")
    const [cadastroErro, setCadastroErro] = useState("")
    const [cadastroSucesso, setCadastroSucesso] = useState("")

    return (
        <UsuarioContext.Provider value={{ usuario, setUsuario, Login, Logout, loginErro, setLoginErro, cadastroErro, setCadastroErro, CadastrarUsuario, cadastroSucesso, setCadastroSucesso, token, setToken, carregandoSessao, sessaoRef, avisoExpiracao, sessaoExpirada, refreshToken, setRefreshToken }}>
            {children}
        </UsuarioContext.Provider>
    )
}

function obterExpiracaoToken(token) {
    try {
        const payload = token.split(".")[1]

        const payloadBase64 = payload
            .replace(/-/g, "+")
            .replace(/_/g, "/")

        const dados = JSON.parse(atob(payloadBase64))

        return dados.exp
    } catch {
        return null
    }
}

function calcularTempoRestante(token) {
    const expiracao = obterExpiracaoToken(token)

    if (!expiracao) {
        return null
    }

    const agora = Date.now()
    const tempoExpiracao = expiracao * 1000

    return tempoExpiracao - agora
}


