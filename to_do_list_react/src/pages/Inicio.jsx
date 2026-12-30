import { useTarefas } from "../context/useTarefas"
import { useState, useMemo, useEffect } from "react"
import ListaTarefas from "./ListaTarefas"
import { BarraProgresso } from "../components/ResumoTarefas"
import { ResumoTarefas } from "../components/ResumoTarefas"
import estilos from "../styles/tarefas.module.css"
import estilosmodal from "../styles/modais.module.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCirclePlus, faFilter, faArrowDownShortWide, faArrowUpShortWide, faDumpster, faArrowRotateRight, faList, faTrash, faX, faTriangleExclamation, faChartSimple} from "@fortawesome/free-solid-svg-icons"

const filtrosPadrao = {
    status: "todas",
    prioridade: "todas",
    data_criacao: "todas",
    data_conclusao: "todas",
    ordenar_por: "status",
    ordem: "pendentes"
}

export function Inicio() {

    const {adicionarTarefa, excluirTarefa, tarefas, adicionandoTarefa, excluindoTarefa} = useTarefas()

    const [titulo, setTitulo] = useState("")
    const [descricao, setDescricao] = useState("")
    const [data_prazo, setData_Prazo] = useState("")
    const [prioridade, setPrioridade] = useState("media")

    const [errosCampos, setErrosCampos] = useState({
        titulo: "",
        descricao: "",
        data_prazo: ""
    })

    const [aberto, setAberto] = useState("")

    const [apiErroCriacao, setApiErroCriacao] = useState("")

    const [modoSelecao, setModoSelecao] = useState(false)
    const [tarefasSelecionadas, setTarefasSelecionadas] = useState([])
    const [menuSelecaoAberto, setMenuSelecaoAberto] = useState(false)
    const [modalAberta, setModalAberta] = useState(false)
    const [modalTentarNovamenteAberta, setModalTentarNovamenteAberta] = useState(false)
    const [tarefasFalhasExclusao, setFalhasTarefasExclusao] = useState([])
    const [tipoExclusaoEmMassa, setTipoExclusaoEmMassa] = useState("")
    const [filtros, setFiltros] = useState(filtrosPadrao)
    const [tarefaParaExcluir, setTarefaParaExcluir] = useState(null)
    const [limparEdicaoAtual, setLimparEdicaoAtual] = useState(false)
    const [erroExclusaoIndividual, setErroExclusaoIndividual] = useState("")
    const [tarefasProcessadasParaExclusao, setTarefasProcessadasParaExclusao] = useState(0)
    const [totalTarefasParaExclusao, setTotalTarefasParaExclusao] = useState(0)
    const [estadoFiltroStatus, setEstadoFiltroStatus] = useState(false)
    const [estadoFiltroPrioridade, setEstadoFiltroPrioridade] = useState(false)
    const [estadoFiltroDataCriacao, setEstadoFiltroDataCriacao] = useState(false)
    const [estadoFiltroDataConclusao, setEstadoFiltroDataConclusao] = useState(false)
    const [estadoFiltroOrdenarPor, setEstadoFiltroOrdenarPor] = useState(true)
    const [estadoFiltroOrdem, setEstadoFiltroOrdem] = useState(true)
    const [mostrarGraficos, setMostrarGraficos] = useState(true)

    const tarefasFiltradasEOrdenadas = useMemo(() => {
        const dias = {
            setedias: 7,
            trintadias: 30,
            noventadias: 90
        }

        const hoje = new Date()

        let tarefasFiltradas = [...tarefas]

        if (filtros.status === 'pendentes') {
            tarefasFiltradas = tarefasFiltradas.filter(tarefa => tarefa.status === "pendente")
        }

        if (filtros.status === 'concluidas') {
            tarefasFiltradas = tarefasFiltradas.filter(tarefa => tarefa.status === "concluida")
        }

        if (filtros.prioridade !== "todas") {
            tarefasFiltradas = tarefasFiltradas.filter(
                tarefa => tarefa.prioridade === filtros.prioridade
            )
        }

        if (filtros.data_criacao !== "todas") {
            tarefasFiltradas= tarefasFiltradas.filter(tarefa => {
                const dataCriacao = new Date(tarefa.criado_em)
                const diasAtras = hoje.getTime() - dias[filtros.data_criacao] * 24 * 60 * 60 * 1000

                return dataCriacao >= diasAtras
            })
        }

        if (filtros.data_conclusao !== 'todas' && filtros.data_conclusao !== null) {

            tarefasFiltradas = tarefasFiltradas.filter(tarefa => {

                if (!tarefa.data_conclusao) {
                    return false
                }
                
                const dataConclusao = new Date(tarefa.data_conclusao)
                const diasAtras = hoje.getTime() - dias[filtros.data_conclusao] * 24 * 60 * 60 * 1000

                return dataConclusao >= diasAtras
                
            })
        }

        switch (filtros.ordenar_por) {

            case 'nenhum':
                return tarefasFiltradas
            
            case 'status':
                
                switch (filtros.ordem) {

                    case 'pendentes':
                        return tarefasFiltradas.sort((a, b) =>
                            Number(a.status === "concluida") - Number(b.status === "concluida")
                        )

                    case 'concluidas':
                        return tarefasFiltradas.sort((a, b) =>
                            Number(b.status === "concluida") - Number(a.status === "concluida")
                        )

                    default:
                        return tarefasFiltradas
                }
            
            case 'prioridade':{
                const ordemPrioridade = {
                    baixa: 1,
                    media: 2,
                    alta: 3
                }
                
                switch (filtros.ordem) {

                    case 'menor':
                        return tarefasFiltradas.sort((a, b) => {
                            return ordemPrioridade[a.prioridade] - ordemPrioridade[b.prioridade]
                        })
                        
                    case 'maior':
                        return tarefasFiltradas.sort((a, b) => {
                            return ordemPrioridade[b.prioridade] - ordemPrioridade[a.prioridade]}
                        )

                    default:
                        return tarefasFiltradas 
                }
            }
            case 'criacao':

                switch (filtros.ordem) {
                    
                    case 'recente':
                        return tarefasFiltradas.sort((a, b) => {
                            const dataA = new Date(a.criado_em).getTime()
                            const dataB = new Date(b.criado_em).getTime()
                            return dataB - dataA
                        })

                    case 'antigo':
                        return tarefasFiltradas.sort((a, b) => {
                            const dataA = new Date(a.criado_em).getTime()
                            const dataB = new Date(b.criado_em).getTime()
                            return dataA - dataB
                        })

                    default:
                        return tarefasFiltradas
                }

            case 'conclusao':
                
                switch (filtros.ordem) {
                    
                    case 'recente':
                        return tarefasFiltradas.sort((a, b) => {

                            if (!a.data_conclusao && !b.data_conclusao) return 0
                            if (!a.data_conclusao) return 1
                            if (!b.data_conclusao) return -1

                            const dataA = new Date(a.data_conclusao).getTime()
                            const dataB = new Date(b.data_conclusao).getTime()

                            return dataB - dataA
                        })
                        
                    case 'antigo':
                        return tarefasFiltradas.sort((a, b) => {

                            if (!a.data_conclusao && !b.data_conclusao) return 0
                            if (!a.data_conclusao) return 1
                            if (!b.data_conclusao) return -1

                            const dataA = new Date(a.data_conclusao).getTime()
                            const dataB = new Date(b.data_conclusao).getTime()

                            return dataA - dataB
                        })
                        
                    default:
                        return tarefasFiltradas
                }

            default:
                return tarefasFiltradas 
    }}, [filtros, tarefas])

    function pegarDataAtual() {
        const dataAtual = new Date()
        const ano = dataAtual.getFullYear()
        const mes = String(dataAtual.getMonth() + 1).padStart(2, "0")
        const dia = String(dataAtual.getDate()).padStart(2, "0")
        return `${ano}-${mes}-${dia}`
    }

    async function tentarAdicionarTarefa() {
        setApiErroCriacao("")

        if (titulo.trim().length < 1) {
            setErrosCampos(anterior => ({...anterior, titulo: "Título não pode estar vazio"}))
            return
        }

        if (data_prazo) {
            const dataAtualFormatada = pegarDataAtual()

            if (data_prazo < dataAtualFormatada) {
                setErrosCampos(anterior => ({...anterior, data_prazo: "Digite uma data de prazo válida."}))
                return
            }
        }
        
        const dados = {
            titulo: titulo.trim(),
            descricao: descricao.trim(),
            data_prazo: data_prazo || null,
            prioridade: prioridade
        }
        
        const resposta = await adicionarTarefa(dados)

        if (resposta.sucesso) {
            setErrosCampos({
                titulo: "",
                descricao: "",
                data_prazo: ""
            })

            setTitulo("")
            setDescricao("")
            setData_Prazo("")
            setPrioridade("media")
        } else {
            setApiErroCriacao(resposta.erro)
        }
    }

    function ativarModoSelecao() {
        setModoSelecao(true)
        setTarefasSelecionadas([])
    }

    function cancelarSelecao() {
        setModoSelecao(false)
        setTarefasSelecionadas([])
        setMenuSelecaoAberto(false) 
    }

    function cancelarExclusaoEmMassa() {
        setFalhasTarefasExclusao([])
        setModalAberta(false)
        setModalTentarNovamenteAberta(false)
    }

    async function confirmarExclusaoIndividual() {
        setLimparEdicaoAtual(true) 
        setErroExclusaoIndividual("")

        const resposta = await excluirTarefa(tarefaParaExcluir.id)

        if (!resposta.sucesso) {
            setErroExclusaoIndividual(resposta.erro)
            return
        }

        setTarefaParaExcluir(null)
    }

    function barraProcessoExclusaoEmMassa() {
        const porcentagem = totalTarefasParaExclusao > 0 ? (tarefasProcessadasParaExclusao / totalTarefasParaExclusao) * 100 : 0
        
        return (
            <div className={estilosmodal.barracarregada} style={{width: `${Math.round(porcentagem)}%`}}>
                <span className={estilosmodal.porcentagem}>{Math.round(porcentagem)}%</span>
            </div>
        )
    }

    async function excluirEmMassa(idsTarefas) {
        setFalhasTarefasExclusao([])
        setLimparEdicaoAtual(true)

        const falhas = []

        for (const id of idsTarefas) {
            const resposta = await excluirTarefa(id)
            
            if (!resposta.sucesso) {
                falhas.push(id)
            }

            setTarefasProcessadasParaExclusao(prev => prev + 1)
        }

        setTotalTarefasParaExclusao(0)

        setTarefasProcessadasParaExclusao(0)

        setFalhasTarefasExclusao(falhas)

        if (falhas.length > 0) {
            setModalTentarNovamenteAberta(true)
        } else {
            setModalTentarNovamenteAberta(false)
            setFalhasTarefasExclusao([])
        }

        setModalAberta(false)
    }
    
    return (
        <div>
            {tarefaParaExcluir && (
                <div id={estilosmodal.modalexclusaoindividual}>
                <div className={estilosmodal.conteudomodal}>
                    <h2 className={estilosmodal.tituloaviso}>Tem certeza que deseja excluir esta tarefa?<FontAwesomeIcon icon={faTriangleExclamation} className={estilosmodal.iconalerta} /></h2>
                    <div className={estilosmodal.informacaotarefa}>
                        <p className={estilosmodal.titulotarefamodal}>{tarefaParaExcluir.titulo}</p>
                        <p className={estilosmodal.aviso}>Está ação não poderá ser desfeita.</p>
                    </div>
                    {erroExclusaoIndividual && (
                        <p className="erro">{erroExclusaoIndividual}</p>
                    )}
                    <div className={estilosmodal.botoesmodal}>
                        <button className={estilosmodal.cancelarmodal} onClick={() => {
                            setTarefaParaExcluir(null)
                            setErroExclusaoIndividual("")
                        }}><FontAwesomeIcon icon={faX} className={estilosmodal.iconcancelar} />Cancelar</button>
                        <button disabled={excluindoTarefa} className={estilosmodal.excluir} onClick={() => {
                            confirmarExclusaoIndividual()
                        }}>
                            <FontAwesomeIcon icon={faTrash} className={estilosmodal.iconexcluir} />
                            {erroExclusaoIndividual ? "Tentar novamente" : excluindoTarefa ? "Excluindo..." : "Excluir"}
                        </button>
                    </div>
                </div>
            </div>
            )}
            
            {modalTentarNovamenteAberta && (
                <div id={estilosmodal.modalresultadotarefasdeletadas}>
                    <div className={estilosmodal.conteudomodal}>
                        <h2 className={estilosmodal.tituloaviso}>Não foi possível exluir todas as tarefas.<FontAwesomeIcon icon={faTriangleExclamation} className={estilosmodal.iconalerta} /></h2>

                        <p className={estilosmodal.mensagemconfirmacao}>Deseja tentar novamente?</p>

                        <div className={estilosmodal.informacaotarefa}>
                            <p className={estilosmodal.aviso}>{tarefasFalhasExclusao.length} tarefas não foram exluidas.</p>
                        </div>

                        {excluindoTarefa && (
                            <div className={estilosmodal.divbarracarregamento}>
                                {barraProcessoExclusaoEmMassa()}
                           </div> 
                        )}

                        <div className={estilosmodal.botoesmodal}>
                            <button className={estilosmodal.cancelarmodal} onClick={cancelarExclusaoEmMassa}><FontAwesomeIcon icon={faX} className={estilosmodal.iconcancelar} />Cancelar</button>
                            <button disabled={excluindoTarefa} className={estilosmodal.excluirnovamente} onClick={() => {
                                setTotalTarefasParaExclusao(tarefasFalhasExclusao.length)
                                excluirEmMassa(tarefasFalhasExclusao)
                                }}><FontAwesomeIcon icon={faTrash} className={estilosmodal.iconexcluir} />{excluindoTarefa ? "Excluindo..." : "Tentar novamente"}</button>
                        </div>
                    </div>
                </div>
            )}
            
            {modalAberta && tipoExclusaoEmMassa ? (
               <div id={estilosmodal.modalconfirmacao}>
                    <div className={estilosmodal.conteudomodal}>
                        <h2 className={estilosmodal.tituloaviso}>Excluir tarefas?<FontAwesomeIcon icon={faTriangleExclamation} className={estilosmodal.iconalerta} /></h2>

                        <p className={estilosmodal.mensagemconfirmacao}>Tem que certeza que deseja excluir essas tarefas ?</p>

                        <div className={estilosmodal.informacaotarefa}>
                            <h3 className={estilosmodal.titulotarefa}>{tipoExclusaoEmMassa === "selecao" ? tarefasSelecionadas.length : tarefasFiltradasEOrdenadas.length} tarefas serão excluidas.</h3>
                            <p className={estilosmodal.aviso}>Está ação não pode ser desfeita.</p>
                        </div>

                        {excluindoTarefa && (
                            <div className={estilosmodal.divbarracarregamento}>
                                {barraProcessoExclusaoEmMassa()}
                           </div> 
                        )}

                        <div className={estilosmodal.botoesmodal}>
                            <button className={estilosmodal.cancelarmodal} onClick={() => {
                                setModalAberta(false) 

                                if (tipoExclusaoEmMassa === "selecao") {
                                    cancelarSelecao() 
                                }
                            }}><FontAwesomeIcon icon={faX} className={estilosmodal.iconcancelar} />Cancelar</button>
                            <button disabled={excluindoTarefa} className={estilosmodal.excluir} onClick={() => {
                                if (tipoExclusaoEmMassa === "selecao") {
                                    setTotalTarefasParaExclusao(tarefasSelecionadas.length)
                                    excluirEmMassa(tarefasSelecionadas)
                                    cancelarSelecao()
                                }

                                if (tipoExclusaoEmMassa === "filtradas") {
                                    setTotalTarefasParaExclusao(tarefasFiltradasEOrdenadas.length)
                                    excluirEmMassa(
                                        tarefasFiltradasEOrdenadas.map(tarefa => tarefa.id)
                                    )
                                }

                            }}><FontAwesomeIcon icon={faTrash} className={estilosmodal.iconexcluir} />{excluindoTarefa ? "Excluindo..." : "Excluir"}</button>
                        </div>
                    </div>
                </div> 
            ) : null }
            
            <div id={estilos.areacriacao}>
                <FontAwesomeIcon icon={faCirclePlus} className={estilos.iconnovatarefa}/>
                <span className={estilos.nomearea}>Nova tarefa</span>
                <div className={estilos.campo}>
                    <input className={errosCampos.titulo ? estilos.campoinvalidotarefa : ""} value={titulo} onKeyDown={(evento) => {
                        if (evento.key === 'Enter') {
                            tentarAdicionarTarefa()
                        }
                    }} onChange={(evento) => {
                        setTitulo(evento.target.value)
                        setErrosCampos(anterior => ({...anterior, titulo: ""}))
                        }} type="text" id={estilos.titulocriacao} maxLength="30" placeholder="Título da tarefa"/>
                    <div id={estilos.mensagenstitulocriacao}>
                        <div>
                            {errosCampos.titulo ? <p id={estilos.errotitulo} className="erro">{errosCampos.titulo}</p> : null}
                        </div>
                        <div>
                            <p className={titulo.length === 30 ? "erro" : estilos.contadortitulo}>{titulo.length}/30</p>
                        </div>
                    </div>
                </div>
                <div className={estilos.campo}>
                    <textarea className={errosCampos.descricao ? estilos.campoinvalidotarefa : ""} value={descricao} onKeyDown={(evento) => {
                        if (evento.key === 'Enter') {
                            tentarAdicionarTarefa()
                        }
                    }} onChange={(evento) => {
                        setDescricao(evento.target.value)
                        setErrosCampos(anterior => ({...anterior, descricao: ""}))
                        }} id={estilos.descricaocriacao} maxLength="150" placeholder="Descrição (Opicional)"></textarea>
                    <div id={estilos.mensagensdescricaocriacao}>
                        <div>
                            {errosCampos.descricao ? <p id={estilos.errodescricao} className="erro">{errosCampos.descricao}</p> : null}
                        </div>
                        <div>
                            <p className={descricao.length === 150 ? "erro" : estilos.contadordescricao}>{descricao.length}/150</p>
                        </div>
                    </div>
                </div>

                <div className={estilos.campo}>
                    <span style={{color: "var(--cor-texto-secundario)", fontSize: "0.8em"}}>Prioridade</span>
                    <select disabled={modoSelecao} className={estilos.selectprioridade} value={prioridade} onChange={(evento) => setPrioridade(evento.target.value)}>
                        <option value="baixa">Baixa</option>
                        <option value="media">Média</option>
                        <option value="alta">Alta</option>
                    </select>
                </div>

                <div className={estilos.data}>
                    <p>Prazo (Opicional)</p>
                    <input className={errosCampos.data_prazo ? estilos.campoinvalidotarefa : ""} value={data_prazo} onKeyDown={(evento) => {
                        if (evento.key === 'Enter') {
                            tentarAdicionarTarefa()
                        }
                    }} onChange={(evento) => {
                        setData_Prazo(evento.target.value)
                        setErrosCampos(anterior => ({...anterior, data_prazo: ""}))
                        }} type="date" id={estilos.data}/>
                    {errosCampos.data_prazo ? <span id={estilos.msgerrodata} className="erro">{errosCampos.data_prazo}</span> : null}
                </div>
                {apiErroCriacao ? <span className="erro">{apiErroCriacao}</span> : null}
                <button disabled={modoSelecao ? modoSelecao : adicionandoTarefa ? adicionandoTarefa : false} onClick={tentarAdicionarTarefa} id={estilos.adicionar}>{adicionandoTarefa ? "Adicionando..." : "Adicionar"}</button>
            </div>

            <div id={estilos.containergraficos}>
                <div className={estilos.divelementosgraficos}>
                    <span className={estilos.nomearea}>
                        <FontAwesomeIcon icon={faChartSimple} className={estilos.icongraficos} />
                        Gráficos
                    </span>
                    <button onClick={() => setMostrarGraficos(mostrarGraficos => !mostrarGraficos)} className={estilos.botaograficos}> {mostrarGraficos ? <FontAwesomeIcon icon={faArrowUpShortWide} /> : <FontAwesomeIcon icon={faArrowDownShortWide} />} Gráficos</button>
                </div>
                <div style={{height: mostrarGraficos ? "150px" : "0px"}} className={estilos.divgraficos}>
                        <div className={`${estilos.graficos} ${mostrarGraficos ? estilos.aberta : ""}`}>
                            <ResumoTarefas />
                        </div>
                </div>
            </div>

            <div id={estilos.filtros} className={aberto ? aberto : null}>
                <div className={estilos.elementosiniciais}>
                    <span className={estilos.elementovisualfunil}><FontAwesomeIcon icon={faFilter} className={estilos.iconfiltros} /></span>
                    <div className={estilos.elementos}>
                        <span className={estilos.nomearea}>Filtros</span>
                        <div><button id={estilos.mostrarfiltros} className={estilos.botaofiltro} onClick={() => aberto ? setAberto("") : setAberto(estilos.aberto)}>{aberto ? <FontAwesomeIcon icon={faArrowUpShortWide} /> : <FontAwesomeIcon icon={faArrowDownShortWide} />} Filtros</button></div>
                    </div>
                </div>
                <div id={estilos.agrupadorelementosfiltro} className={aberto}>
                    <div id={estilos.containerfiltros} >
                        <div id={estilos.colunaum}>
                            <div id={estilos.status}>
                                <p className={estilos.nomearea}>Status:</p>
                                <select className={estilos.selectfiltros} id={estadoFiltroStatus ? estilos.ativo : ""} disabled={modoSelecao} onChange={evento => {
                                    setFiltros(anterior => ({...anterior, status: evento.target.value}))
                                    {evento.target.value !== "todas" ? setEstadoFiltroStatus(true) : setEstadoFiltroStatus(false)}
                                }} value={filtros.status}>
                                    <option value="todas">Todas</option>
                                    <option value="concluidas">Concluídas</option>
                                    <option value="pendentes">Pendentes</option>
                                </select>
                            </div>
                            <div id={estilos.prioridade}>
                                <p className={estilos.nomearea}>Prioridade:</p>
                                <select className={estilos.selectfiltros} id={estadoFiltroPrioridade ? estilos.ativo : ""} disabled={modoSelecao} onChange={evento => {
                                    setFiltros(anterior => ({...anterior, prioridade: evento.target.value}))
                                    {evento.target.value !== "todas" ? setEstadoFiltroPrioridade(true) : setEstadoFiltroPrioridade(false)}
                                }} value={filtros.prioridade}>
                                    <option value="todas">Todas</option>
                                    <option value="alta">Alta</option>
                                    <option value="media">Média</option>
                                    <option value="baixa">Baixa</option>
                                </select>
                            </div>
                            <div id={estilos.datacriacao}>
                                <p className={estilos.nomearea}>Data de Criação:</p>
                                <select className={estilos.selectfiltros} id={estadoFiltroDataCriacao ? estilos.ativo : ""} disabled={modoSelecao} onChange={evento => {
                                    setFiltros(anterior => ({...anterior, data_criacao: evento.target.value}))
                                    {evento.target.value !== "todas" ? setEstadoFiltroDataCriacao(true) : setEstadoFiltroDataCriacao(false)}
                                }} value={filtros.data_criacao}>
                                    <option value="todas">Todas</option>
                                    <option value="setedias">Últimos 7 dias</option>
                                    <option value="trintadias">Últimos 30 dias</option>
                                    <option value="noventadias">Últimos 90 dias</option>
                                </select>
                            </div>
                        </div>
                        <div id={estilos.colunadois}>
                            <div id={estilos.dataconclusao}>
                                <p className={estilos.nomearea}>Data de Conclusão:</p>
                                <select className={estilos.selectfiltros} id={estadoFiltroDataConclusao ? estilos.ativo : ""} disabled={modoSelecao} onChange={evento => {
                                    setFiltros(anterior => ({...anterior, data_conclusao: evento.target.value}))
                                    {evento.target.value !== "todas" ? setEstadoFiltroDataConclusao(true) : setEstadoFiltroDataConclusao(false)}
                                }} value={filtros.data_conclusao}>
                                    <option value="todas">Todas</option>
                                    <option value="setedias">Últimos 7 dias</option>
                                    <option value="trintadias">Últimos 30 dias</option>
                                    <option value="noventadias">Últimos 90 dias</option>
                                </select>
                            </div>
                            <div id={estilos.ordenarpor}>
                                <p className={estilos.nomearea}>Ordenar por:</p>
                                <select className={estilos.selectfiltros} id={estadoFiltroOrdenarPor ? estilos.ativo : ""} disabled={modoSelecao} onChange={evento => {
                                    const campo = evento.target.value

                                    setFiltros(anterior => ({
                                        ...anterior,
                                        ordenar_por: campo,
                                        ordem:
                                            campo === "nenhum" ? ("nenhum", setEstadoFiltroOrdem(false)) :
                                            campo === "prioridade" ? ("menor", setEstadoFiltroOrdem(true)) :
                                            campo === "criacao" || campo === "conclusao" ? ("recente", setEstadoFiltroOrdem(true)) :
                                            ("pendentes", setEstadoFiltroOrdem(true))
                                    }))
                                    {evento.target.value !== "nenhum" ? setEstadoFiltroOrdenarPor(true) : setEstadoFiltroOrdenarPor(false)}
                                }} value={filtros.ordenar_por}>
                                    <option value="nenhum">Nenhum</option>
                                    <option value="status">Status</option>
                                    <option value="prioridade">Prioridade</option>
                                    <option value="criacao">Data de criação</option>
                                    <option value="conclusao">Data de conclusão</option>
                                </select>
                            </div>
                            <div id={estilos.ordem}>
                                <p className={estilos.nomearea}>Ordem:</p>
                                <select className={estilos.selectfiltros} id={estadoFiltroOrdem ? estilos.ativo : ""} disabled={modoSelecao} onChange={evento => {
                                    setFiltros(anterior => ({...anterior, ordem: evento.target.value}))
                                    {evento.target.value !== "nenhum" ? setEstadoFiltroOrdem(true) : setEstadoFiltroOrdem(false)}
                                }} value={filtros.ordem}>
                                    {filtros.ordenar_por === "nenhum" ? (<option value="nenhum">Nenhum</option>) 
                                        : filtros.ordenar_por === "prioridade" ? (
                                            <>
                                                <option className={estilos.opcum} value="menor">Menor</option>
                                                <option className={estilos.opcdois} value="maior">Maior</option>
                                            </>
                                        ) : filtros.ordenar_por === "criacao" || filtros.ordenar_por === "conclusao" ? (
                                            <>
                                                <option className={estilos.opcum} value="recente">Mais recente</option>
                                                <option className={estilos.opcdois} value="antigo">Mais antiga</option>
                                            </>
                                        ) : (
                                            <>
                                                <option className={estilos.opcum} value="pendentes">Pendentes</option>
                                                <option className={estilos.opcdois} value="concluidas">Concluídas</option>
                                            </>
                                        )
                                    }
                                </select>
                            </div>
                        </div>
                    </div>
                    <div id={estilos.divreset} >
                        <button disabled={modoSelecao} onClick={() => {
                            setModalAberta(true)
                            setTipoExclusaoEmMassa("filtradas")
                            }} id={estilos.apagarfiltradas}>
                            <FontAwesomeIcon icon={faDumpster} /> Apagar filtradas</button>
                        <button disabled={modoSelecao} onClick={() => setFiltros(filtrosPadrao)} id={estilos.resetarfiltros}>
                            <FontAwesomeIcon icon={faArrowRotateRight} /> Resetar
                        </button>
                    </div>
                </div>
            </div>
            
            <div id={estilos.divlista}>
                <div className={estilos.elementoslista}>
                    <div className={estilos.intermedirariaelementoslista}>
                        <div style={{display: "flex", width: "100%", alignItems: "center"}}>
                            <FontAwesomeIcon icon={faList} className={estilos.iconlista}/>
                            <span className={estilos.nomearea}>Lista de tarefas</span>
                        </div>
                        
                        <button className={estilos.menuselecao} onClick={() => {
                            {modoSelecao ? null : setMenuSelecaoAberto(anterior => !anterior)}
                            }}>⋮</button>
                        
                        <div id={estilos.divselecionartarefas} className={menuSelecaoAberto ? estilos.aberto : ""}>
                            <div className={estilos.intermediaria}>
                                {!modoSelecao && (
                                    <button className={estilos.botaoselecionartarefas} onClick={ativarModoSelecao}>
                                        Selecionar tarefas
                                    </button>
                                )}
                                {modoSelecao && (
                                    <>
                                        <button className={estilos.botaoexcluirselecionadas} onClick={() => {
                                            {tarefasSelecionadas.length > 0 ? setModalAberta(true) : null}
                                            setTipoExclusaoEmMassa("selecao")
                                        }}>
                                            <FontAwesomeIcon icon={faTrash} className={estilos.iconexcluir}/>
                                            Excluir
                                        </button>
                                        <button className={estilos.botaocancelarselecionadas} onClick={cancelarSelecao}>
                                            <FontAwesomeIcon icon={faX} className={estilos.iconcancelar}/>
                                            Cancelar
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div id={estilos.mostrarestadotarefa}><span>{tarefasFiltradasEOrdenadas.length < 1 && tarefas.length > 0 ? "Nenhuma tarefa corresponde aos filtros." : null}</span></div>
                <ListaTarefas
                    modoSelecao={modoSelecao}
                    tarefasSelecionadas={tarefasSelecionadas}
                    setTarefasSelecionadas={setTarefasSelecionadas}
                    cancelarEdicaoAtual={modoSelecao}
                    tarefasFiltradasEOrdenadas={tarefasFiltradasEOrdenadas}
                    setTarefaParaExcluir={setTarefaParaExcluir}
                    limparEdicaoAtual={limparEdicaoAtual}
                    setLimparEdicaoAtual={setLimparEdicaoAtual}
                    pegarDataAtual={pegarDataAtual}
                />
            </div>
        </div>
    )
}

