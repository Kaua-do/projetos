import { useState, useEffect } from "react"
import { UsuarioContext } from "./UsuarioContext"
import { requisicaoAPI } from "../services/api"

export function UsuarioProvider({ children }) {
    const [usuario, setUsuario] = useState(null)
    const [token, setToken] = useState(() => {
        const dados = localStorage.getItem("token")
        return dados ? JSON.parse(dados) : null
    })

    useEffect(() => {
        token ? 
        localStorage.setItem("token", JSON.stringify(token)) :
        localStorage.removeItem("token")
    }, [token])

    useEffect(() => {
        
        if (token) {
            async function verificarSessao() {
                try {
                    const dadosUsuario = await requisicaoAPI({
                        endpoint: "/usuarios/me",
                        metodo: "GET",
                        token
                    })
                    
                    setUsuario(dadosUsuario)
                } catch (erro) {
                    setToken(null)
                    setUsuario(null)
                }  
            }
            
            verificarSessao()
        }
    }, [])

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
        setLoginErro("")
        
        try {
            const resposta = await requisicaoAPI({
                endpoint: "/auth/login",
                metodo: "POST",
                dados: {
                    username: email, 
                    password: senha
                },
                formulario: true
            })

            setToken(resposta.access_token)

            const dadosUsuario = await requisicaoAPI({
                endpoint: "/usuarios/me",
                metodo: "GET",
                token: resposta.access_token
            })

            setUsuario(dadosUsuario)   

            return true
        } catch (erro) {
            setToken(null)
            setUsuario(null)
            setLoginErro(erro.message)
            return false
        }
    }

    function Logout() {
        setUsuario(null)
        setToken(null)
    }

    const [loginErro, setLoginErro] = useState("")
    const [cadastroErro, setCadastroErro] = useState("")
    const [cadastroSucesso, setCadastroSucesso] = useState("")

    return (
        <UsuarioContext.Provider value={{ usuario, setUsuario, Login, Logout, loginErro, setLoginErro, cadastroErro, setCadastroErro, CadastrarUsuario, cadastroSucesso, setCadastroSucesso, token, setToken }}>
            {children}
        </UsuarioContext.Provider>
    )
}

