import { useUsuario } from "../context/useUsuario"
import { useNavigate } from "react-router-dom"
import { useState } from "react"

export function PaginaLogin() {
    const { CadastrarUsuario, Login, cadastroErro, setCadastroErro, loginErro, setLoginErro, cadastroSucesso, sessaoExpirada } = useUsuario()
    const navegar = useNavigate()

    async function fazerLogin(evento) {
        evento.preventDefault()

        if (emailLog.trim() === "" || senhaLog === "") {
            setLoginErro("Digite o Email e a Senha.")
            return
        }

        setCarregando(true)

        try {
            const sucesso = await Login(emailLog, senhaLog)

            if (sucesso) {
                setEmailLog("")
                setSenhaLog("")
                navegar("/painel")
            }
        } finally {
            setCarregando(false) 
        }
    }

    async function fazerCadastro(evento) {
        evento.preventDefault()

        if (emailCad.trim() === "" || senhaCad === "") {
            setCadastroErro("Preencha os campos.")
            return
        }

        if (nome.trim().length < 3 || nome.trim().length > 9) {
            setErroNome("O nome deve ter entre 3 e 9 caracteres.")
            return
        }

        if (senhaCad.length < 6 || senhaCad.length > 100) {
            setCadastroErro("A senha deve ter entre 6 e 100 caracteres.")
            return
        }

        if (senhaCad !== senhaCadConfirm) {
            setCadastroErro("As senhas não coincidem.")
            return
        }

        setCadastroCarregando(true)

        try {
            const resposta = await CadastrarUsuario(nome, emailCad, senhaCad)

            if (resposta) {
                setNome("")
                setErroNome("")
                setEmailCad("")
                setSenhaCad("") 
                setSenhaCadConfirm("")
            }

        } finally {
            setCadastroCarregando(false)  
        } 
    }

    const [nome, setNome] = useState("")
    const [erroNome, setErroNome] = useState("")

    const [carregando, setCarregando] = useState(false)
    const [cadastroCarregando, setCadastroCarregando] = useState(false)

    const [emailCad, setEmailCad] = useState("")
    const [senhaCad, setSenhaCad] = useState("")
    const [senhaCadConfirm, setSenhaCadConfirm] = useState("")

    const [emailLog, setEmailLog] = useState("")
    const [senhaLog, setSenhaLog] = useState("")

    return (
        <div>
            <p>Cadastro</p>
            <form onSubmit={fazerCadastro}>
                <input type="text" required maxLength={9} placeholder="Nome" value={nome} onChange={(evento) => {
                    setNome(evento.target.value)
                    setErroNome("")
                }}/>
                {erroNome ? <p>{erroNome}</p> : null}
                <input type="email" required value={emailCad} onChange={(evento) => {
                        setEmailCad(evento.target.value)
                        setCadastroErro("")
                    }
                }placeholder="Email"/>
                <input type="password" required minLength={6} maxLength={100} value={senhaCad} onChange={(evento) => {
                        setSenhaCad(evento.target.value)
                        setCadastroErro("")
                    }
                }placeholder="Senha"/>
                <input type="password" minLength={6} maxLength={100} value={senhaCadConfirm} onChange={(evento) => {
                        setSenhaCadConfirm(evento.target.value)
                        setCadastroErro("")
                    }
                }placeholder="Confirmar senha"/>
                {cadastroErro? <p>{cadastroErro}</p> : null}
                {cadastroSucesso ? <p>{cadastroSucesso}</p> : null}
                <button type="submit" disabled={cadastroCarregando}>{cadastroCarregando ? "Cadastrando..." : "Cadastrar"}</button>
            </form>

            <p>Login</p>
            <form onSubmit={fazerLogin}>
                <input type="email" required value={emailLog} onChange={(evento) => {
                        setEmailLog(evento.target.value)
                        setLoginErro("")
                    }
                }placeholder="Email"/>
                <input type="password" required value={senhaLog} onChange={(evento) => {
                        setSenhaLog(evento.target.value)
                        setLoginErro("")
                    }
                }placeholder="Senha"/>
                {loginErro? <p>{loginErro}</p> : null}
                <button disabled={carregando} type="submit">Login</button>
            </form>

            {sessaoExpirada && <p>Sua sessão expirou. Faça login novamente.</p>}
        </div>
    )
}
