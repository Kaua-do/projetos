import { useUsuario } from "../context/useUsuario"
import { useNavigate } from "react-router-dom"
import { useState, useRef } from "react"
import estilos from "../styles/autenticacao.module.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faEnvelope, faUser, faKey, faArrowRotateRight, faCircleExclamation, faCircleCheck, faX, faEyeSlash, faEye } from "@fortawesome/free-solid-svg-icons"

export function PaginaLogin() {
    const { CadastrarUsuario, Login, cadastroErro, setCadastroErro, loginErro, setLoginErro, sessaoExpirada } = useUsuario()
    const navegar = useNavigate()

    const [cadastroRealizado, setCadastroRealizado] = useState(false)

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

            setCadastroRealizado(true)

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

    const [telaCadastro, setTelaCadastro] = useState(true)

    const [inputNomeFoco, setInputNomeFoco] = useState(false)
    const inputNome = useRef(null)

    const [inputEmailFoco, setInputEmailFoco] = useState(false)
    const inputEmail = useRef(null)

    const [inputSenhaFoco, setInputSenhaFoco] = useState(false)
    const inputSenha = useRef(null)

    const [inputConfirmarSenhaFoco, setInputConfirmarSenhaFoco] = useState(false)
    const inputConfirmarSenha = useRef(null)

    const [inputLoginEmailFoco, setInputLoginEmailFoco] = useState(false)
    const inputLoginEmail = useRef(null)

    const [inputLoginSenhaFoco, setInputLoginSenhaFoco] = useState(false)
    const inputLoginSenha = useRef(null)

    const [mostrarSenha, setMostrarSenha] = useState(false)

    return (
        <div id={estilos.paginalogin}>
            <main>
                {telaCadastro ? (
                    <div id={estilos.telaCadastro} className={telaCadastro ? estilos.entrandocadastro : estilos.saindocadastro}>
                        <h3 className={estilos.titulocadastro}>Cadastre sua conta</h3>
                        <p className={estilos.mensageminicial}>Comece agora a organizar suas tarefas.</p>
                        <form onSubmit={fazerCadastro}>
                            <div className={estilos.divinput}>
                                <p className={estilos.nomeareacadastro}><FontAwesomeIcon icon={faUser} className={estilos.iconusuario} />Nome de usuário</p>
                                <div className={estilos.elementos}>
                                    <div className={estilos.icon}><i className="fa-solid fa-user"></i></div>
                                    <input ref={inputNome} id={estilos.nome} className={estilos.input}  type="text" required maxLength={9} placeholder="Nome" value={nome} onFocus={() => setInputNomeFoco(true)} onChange={(evento) => {
                                        setNome(evento.target.value)
                                        setErroNome("")
                                    }}/>
                                    {nome.length > 0 && (
                                       <div className={estilos.limparcampo}><FontAwesomeIcon icon={faX} className={estilos.iconlimparcampo} onClick={() => {
                                        setNome("")
                                        inputNome.current.focus()
                                    }}/></div> 
                                    )}
                                </div>
                            </div>
                            <div className={estilos.divinput}>
                                <p className={estilos.nomeareacadastro}><FontAwesomeIcon icon={faEnvelope} className={estilos.iconemail} />Email</p>
                                <div className={estilos.elementos}>
                                    <div className={estilos.icon}><i className="fa-solid fa-envelope"></i></div>
                                    <input ref={inputEmail} id={estilos.emailcadastro} className={estilos.input}  type="email" required value={emailCad} onFocus={() => setInputEmailFoco(true)} onChange={(evento) => {
                                        setEmailCad(evento.target.value)
                                        setCadastroErro("")
                                    }
                                }placeholder="Email"/>
                                    {emailCad.length > 0 && (
                                        <div className={estilos.limparcampo}><FontAwesomeIcon icon={faX} className={estilos.iconlimparcampo} onClick={() => {
                                            setEmailCad("")
                                            inputEmail.current.focus()
                                        }} /></div> 
                                    )}
                                </div>
                            </div>
                            <div className={estilos.divinput}>
                                <p className={estilos.nomeareacadastro}><FontAwesomeIcon icon={faKey} className={estilos.iconchave} />Senha</p>
                                <div className={estilos.elementos}>
                                    <div className={estilos.icon}><i className="fa-solid fa-lock"></i></div>
                                    <input ref={inputSenha} id={estilos.senhacadastro} className={estilos.input}  type={mostrarSenha ?"text" : "password"} required minLength={6} maxLength={100} value={senhaCad} onFocus={() => setInputSenhaFoco(true)} onChange={(evento) => {
                                            setSenhaCad(evento.target.value)
                                            setCadastroErro("")
                                        }
                                    }placeholder="Senha"/>
                                    {senhaCad.length > 0 && (
                                        <div className={estilos.limparcampo}><FontAwesomeIcon icon={faX} className={estilos.iconlimparcampo} onClick={() => {
                                        setSenhaCad("")
                                        inputSenha.current.focus()
                                        }} /></div>
                                    )}
                                </div>
                            </div>
                            <div className={estilos.divinput}>
                                <p className={estilos.nomeareacadastro}><FontAwesomeIcon icon={faKey} className={estilos.iconchave} />Confirmar senha</p>
                                <div className={estilos.elementos}>
                                    <div className={estilos.icon}><i className="fa-solid fa-lock"></i></div>
                                    <input ref={inputConfirmarSenha} id={estilos.confirmarsenhacadastro} className={estilos.input}  type={mostrarSenha ? "text" : "password"} minLength={6} maxLength={100} value={senhaCadConfirm} onFocus={() => setInputConfirmarSenhaFoco(true)} onChange={(evento) => {
                                            setSenhaCadConfirm(evento.target.value)
                                            setCadastroErro("")
                                        }
                                    }placeholder="Confirmar senha"/>
                                    {senhaCadConfirm.length > 0 && (
                                        <div className={estilos.limparcampo}><FontAwesomeIcon icon={faX} className={estilos.iconlimparcampo} onClick={() => {
                                        setSenhaCadConfirm("")
                                        inputConfirmarSenha.current.focus()
                                        }} /></div>
                                    )}
                                </div>
                            </div>
                            <span style={{color: "var(--cor-primaria)"}}>Mostrar senha ? {mostrarSenha ? <FontAwesomeIcon icon={faEye} onClick={() => setMostrarSenha(false)} /> : <FontAwesomeIcon icon={faEyeSlash} onClick={() => setMostrarSenha(true)} />}</span>
                            <div className={estilos.diverro}>
                                {cadastroErro? <p className={estilos.erro}>{cadastroErro}</p> : null}
                            </div>
                            {cadastroRealizado && (
                                <div className={estilos.divsucesso}>
                                    <div className={estilos.elementosmensagemsucesso} role="status" aria-live="polite">
                                        <h3 className={estilos.titulosucesso}><FontAwesomeIcon icon={faCircleCheck} className={estilos.iconcadastro} /> Cadastro realizado!</h3>
                                        <p id={estilos.sucessocadastro} className={estilos.sucesso}>Sua conta foi criada com sucesso! Agora você já pode entrar usando seu e-mail e senha.</p>
                                    </div>
                                </div>
                            )}

                            <button id={estilos.cadastrar} type="submit" disabled={cadastroCarregando}>{cadastroCarregando ? <><FontAwesomeIcon icon={faArrowRotateRight} className={estilos.carregando} /> Cadastrando...</> : "Cadastrar"}</button>
                        </form>
                        <div className={estilos.jatemconta}>
                            <p>Já tem uma conta?</p>
                            <button id={estilos.login} className={estilos.login} onClick={() => setTelaCadastro(false)}>Login</button>
                        </div>
                    </div>
                ) :
                    <div id={estilos.telalogin} className={telaCadastro ? estilos.saindologin : estilos.entrandologin}>
                        <h3 className={estilos.titulologin}>Bem vindo de volta!</h3>
                        <p className={estilos.mensageminicial}>Faça login para continuar.</p>
                        <form onSubmit={fazerLogin}>
                            <div className={estilos.divinput}>
                                <p className={estilos.nomearealogin}><FontAwesomeIcon icon={faEnvelope} className={estilos.iconemail} />Email</p>
                                <div className={estilos.elementos}>
                                    <div className={estilos.icon}><i className="fa-solid fa-envelope"></i></div>
                                    <input ref={inputLoginEmail} id={estilos.emaillogin} className={estilos.input}  type="email" required value={emailLog} onFocus={() => setInputLoginEmailFoco(true)} onChange={(evento) => {
                                            setEmailLog(evento.target.value)
                                            setLoginErro("")
                                        }
                                    }placeholder="Email"/>
                                    {emailLog.length > 0 && (
                                        <div className={estilos.limparcampo}><FontAwesomeIcon icon={faX} className={estilos.iconlimparcampo} onClick={() => {
                                        setEmailLog("")
                                        inputLoginEmail.current.focus()
                                        }} /></div>
                                    )}
                                </div>
                            </div>
                            <div className={estilos.divinput}>
                                <p className={estilos.nomearealogin}><FontAwesomeIcon icon={faKey} className={estilos.iconchave} />Senha</p>
                                <div className={estilos.elementos}>
                                    <div className={estilos.icon}><i className="fa-solid fa-lock"></i></div>
                                    <input ref={inputLoginSenha} id={estilos.senhalogin} className={estilos.input}  type={mostrarSenha ? "text" : "password"} required value={senhaLog} onFocus={() => setInputLoginSenhaFoco(true)} onChange={(evento) => {
                                            setSenhaLog(evento.target.value)
                                            setLoginErro("")
                                        }
                                    }placeholder="Senha"/>
                                    {senhaLog.length > 0 && (
                                        <div className={estilos.limparcampo}><FontAwesomeIcon icon={faX} className={estilos.iconlimparcampo} onClick={() => {
                                        setSenhaLog("")
                                        inputLoginSenha.current.focus()
                                        }} /></div>
                                    )}
                                </div>
                            </div>
                            <span style={{color: "var(--cor-primaria)"}}>Mostrar senha ? {mostrarSenha ? <FontAwesomeIcon icon={faEye} onClick={() => setMostrarSenha(false)} /> : <FontAwesomeIcon icon={faEyeSlash} onClick={() => setMostrarSenha(true)} />}</span>
                            <div className={estilos.diverro}>
                                {loginErro? <p className={estilos.erro}>{loginErro}</p> : null}
                            </div>
                            {sessaoExpirada && <p className="erro"><FontAwesomeIcon icon={faCircleExclamation} className={estilos.iconsessaoexpirada} />Sua sessão expirou. Faça login novamente.</p>}
                            <div className={estilos.botaoentrar}>
                                <button id={estilos.entrar} disabled={carregando} type="submit">{carregando ? <><FontAwesomeIcon icon={faArrowRotateRight} className={estilos.carregando} /> Entrando...</> : "Entrar"}</button>
                            </div>
                        </form>
                        <div className={estilos.naotemconta}>
                            <p>Ainda não tem uma conta? </p>
                            <button id={estilos.cadastro} className={estilos.cadastro} onClick={() => setTelaCadastro(true)}>Cadastrar</button>
                        </div>
                        
                    </div>
                }
            </main>
        </div>
    )
}
