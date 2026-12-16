import { useTarefas } from "../context/useTarefas"
import { useState, useMemo } from "react"
import ListaTarefas from "./ListaTarefas"

const filtrosPadrao = {
    status: "todas",
    prioridade: "todas",
    data_criacao: "todas",
    data_conclusao: "todas",
    ordenar_por: "status",
    ordem: "pendentes"
}

export function Inicio() {

    const {adicionarTarefa, excluirTarefa, tarefas} = useTarefas()

    const [titulo, setTitulo] = useState("")
    const [descricao, setDescricao] = useState("")
    const [data_prazo, setData_Prazo] = useState("")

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
    const [exclucaoindividualativa, setExclusaoIndividualAtiva] = useState(false)
    const [exclusaoEmMassaAtiva, setExclusaoEmMassaAtiva] = useState(false)
    const [criacaoEmProcesso, setCriacaoEmProcesso] = useState(false)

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
            data_prazo: data_prazo || null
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

        setExclusaoIndividualAtiva(false)
        setTarefaParaExcluir(null)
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
        }

        setFalhasTarefasExclusao(falhas)

        if (falhas.length > 0) {
            setModalTentarNovamenteAberta(true)
        } else {
            setModalTentarNovamenteAberta(false)
            setFalhasTarefasExclusao([])
        }

        setExclusaoEmMassaAtiva(false)
        setModalAberta(false)

    }
    
    return (
        <div>
            {tarefaParaExcluir && (
                <div id="modalexclusaoindividual">
                <div className="conteudomodal">
                    <h2 className="tituloaviso">Tem certeza que deseja excluir esta tarefa?<i className="fa-solid fa-triangle-exclamation"></i></h2>
                    <div className="informacaotarefa">
                        <p className="titulotarefamodal">{tarefaParaExcluir.titulo}</p>
                        <p className="aviso">Está ação não poderá ser desfeita.</p>
                    </div>
                    {erroExclusaoIndividual && (
                        <p className="erro">{erroExclusaoIndividual}</p>
                    )}
                    <div className="botoesmodal">
                        <button className="cancelarmodal" onClick={() => {
                            setTarefaParaExcluir(null)
                            setErroExclusaoIndividual("")
                        }}>Cancelar</button>
                        <button disabled={exclucaoindividualativa} className="excluir" onClick={() => {
                            setExclusaoIndividualAtiva(true)
                            confirmarExclusaoIndividual()
                        }}>
                            {erroExclusaoIndividual ? "Tentar novamente" : "Excluir"}
                        </button>
                    </div>
                </div>
            </div>
            )}
            
            {modalTentarNovamenteAberta && (
                <div id="modalresultadotarefasdeletadas">
                    <div className="conteudomodal">
                        <h2 className="tituloaviso">Não foi possível exluir todas as tarefas.<i className="fa-solid fa-triangle-exclamation"></i> </h2>

                        <p className="mensagemconfirmacao">Deseja tentar novamente?</p>

                        <div className="informacaotarefa">
                            <p className="aviso">{tarefasFalhasExclusao.length} tarefas não foram exluidas.</p>
                        </div>

                        <div className="carregamento oculto">
                            <div className="divporcentagem"><span className="porcentagem">0%</span></div>
                            <div className="divbarracarregamento"></div>
                        </div>

                        <div className="botoesmodal">
                            <button className="cancelarmodal" onClick={cancelarExclusaoEmMassa}>Cancelar</button>
                            <button disabled={exclusaoEmMassaAtiva} className="excluirnovamente" onClick={() => excluirEmMassa(tarefasFalhasExclusao)}><i className="fa-solid fa-arrows-rotate"></i> Tentar novamente</button>
                        </div>
                    </div>
                </div>
            )}
            
            {modalAberta && (
               <div id="modalconfirmacao">
                    <div className="conteudomodal">
                        <h2 className="tituloaviso">Excluir tarefas?<i className="fa-solid fa-triangle-exclamation"></i></h2>

                        <p className="mensagemconfirmacao">Tem que certeza que deseja excluir essas tarefas ?</p>

                        <div className="informacaotarefa">
                            <h3 className="titulotarefa">{tipoExclusaoEmMassa === "selecao" ? tarefasSelecionadas.length : tarefasFiltradasEOrdenadas.length} tarefas serão excluidas.</h3>
                            <p className="aviso">Está ação não pode ser desfeita.</p>
                        </div>

                        <div className="botoesmodal">
                            <button className="cancelarmodal" onClick={() => {
                                setModalAberta(false) 

                                if (tipoExclusaoEmMassa === "selecao") {
                                    cancelarSelecao() 
                                }
                            }}>Cancelar</button>
                            <button disabled={exclusaoEmMassaAtiva} className="excluir" onClick={() => {
                                if (tipoExclusaoEmMassa === "selecao") {
                                    excluirEmMassa(tarefasSelecionadas)
                                    cancelarSelecao()
                                }

                                if (tipoExclusaoEmMassa === "filtradas") {
                                    excluirEmMassa(
                                        tarefasFiltradasEOrdenadas.map(tarefa => tarefa.id)
                                    )
                                }

                            }}>Excluir</button>
                        </div>
                    </div>
                </div> 
            )}
            
            <div id="areacriacao">
                <i className="fa-solid fa-circle-plus icon"></i>
                <span className="nomearea">Nova tarefa</span>
                <div className="campo">
                    <input value={titulo} onKeyDown={(evento) => {
                        if (evento.key === 'Enter') {
                            tentarAdicionarTarefa()
                        }
                    }} onChange={(evento) => {
                        setTitulo(evento.target.value)
                        setErrosCampos(anterior => ({...anterior, titulo: ""}))
                        }} type="text" id="titulocriacao" maxLength="20" placeholder="Título da tarefa"/>
                    <div id="mensagenstitulocriacao">
                        <div className="div-erro">
                            {errosCampos.titulo ? <p id="errotitulo" className="erro">{errosCampos.titulo}</p> : null}
                        </div>
                        <div className="div-contador">
                            <p className={titulo.length === 20 ? "erro" : "contadortitulo"}>{titulo.length}/20</p>
                        </div>
                    </div>
                </div>
                <div className="campo">
                    <textarea value={descricao} onKeyDown={(evento) => {
                        if (evento.key === 'Enter') {
                            tentarAdicionarTarefa()
                        }
                    }} onChange={(evento) => {
                        setDescricao(evento.target.value)
                        setErrosCampos(anterior => ({...anterior, descricao: ""}))
                        }} id="descricaocriacao" maxLength="150" placeholder="Descrição (Opicional)"></textarea>
                    <div id="mensagensdescricaocriacao">
                        <div className="div-erro">
                            {errosCampos.descricao ? <p id="errodescricao" className="erro">{errosCampos.descricao}</p> : null}
                        </div>
                        <div className="div-contador">
                            <p className={descricao.length === 150 ? "erro" : "contadordescricao"}>{descricao.length}/150</p>
                        </div>
                    </div>
                </div>
                <div className="campo data">
                    <p>Prazo (Opicional)</p>
                    <input value={data_prazo} onKeyDown={(evento) => {
                        if (evento.key === 'Enter') {
                            tentarAdicionarTarefa()
                        }
                    }} onChange={(evento) => {
                        setData_Prazo(evento.target.value)
                        setErrosCampos(anterior => ({...anterior, data_prazo: ""}))
                        }} type="date" id="data"/>
                    {errosCampos.data_prazo ? <span id="msgerrodata" className="erro">{errosCampos.data_prazo}</span> : null}
                </div>
                {apiErroCriacao ? <span className="erro">{apiErroCriacao}</span> : null}
                <button disabled={modoSelecao ? modoSelecao : criacaoEmProcesso ? criacaoEmProcesso : false} onClick={tentarAdicionarTarefa} id="adicionar">Adicionar</button>
            </div>

            <div id="filtros" className={aberto ? aberto : null}>
                <div className="elementosiniciais">
                    <span className="elementovisualfunil"><i className="fa-solid fa-filter icon"></i></span>
                    <div className="elementos">
                        <span className="nomearea">Filtros</span>
                        <div><button id="mostrarfiltros" className="botaofiltro" onClick={() => aberto ? setAberto("") : setAberto("aberto")}><i className="fa-solid fa-arrow-down-wide-short"></i> Filtros</button></div>
                    </div>
                </div>
                <div id="agrupadorelementosfiltro" className={aberto ? aberto : null}>
                    <div id="containerfiltros" >
                        <div id="colunaum">
                            <div id="status">
                                <p className="nomearea">Status:</p>
                                <select disabled={modoSelecao} onChange={evento => {
                                    setFiltros(anterior => ({...anterior, status: evento.target.value}))
                                }} value={filtros.status} id="selectstatusfiltros">
                                    <option value="todas">Todas</option>
                                    <option value="concluidas">Concluídas</option>
                                    <option value="pendentes">Pendentes</option>
                                </select>
                            </div>
                            <div id="prioridade">
                                <p className="nomearea">Prioridade:</p>
                                <select disabled={modoSelecao} onChange={evento => {
                                    setFiltros(anterior => ({...anterior, prioridade: evento.target.value}))
                                }} value={filtros.prioridade} id="selectprioridadefiltros">
                                    <option value="todas">Todas</option>
                                    <option value="alta">Alta</option>
                                    <option value="media">Média</option>
                                    <option value="baixa">Baixa</option>
                                </select>
                            </div>
                            <div id="datacriacao">
                                <p className="nomearea">Data de Criação:</p>
                                <select disabled={modoSelecao} onChange={evento => {
                                    setFiltros(anterior => ({...anterior, data_criacao: evento.target.value}))
                                }} value={filtros.data_criacao} id="selectcriacaofiltros">
                                    <option value="todas">Todas</option>
                                    <option value="setedias">Últimos 7 dias</option>
                                    <option value="trintadias">Últimos 30 dias</option>
                                    <option value="noventadias">Últimos 90 dias</option>
                                </select>
                            </div>
                        </div>
                        <div id="colunadois">
                            <div id="dataconclusao">
                                <p className="nomearea">Data de Conclusão:</p>
                                <select disabled={modoSelecao} onChange={evento => {
                                    setFiltros(anterior => ({...anterior, data_conclusao: evento.target.value}))
                                }} value={filtros.data_conclusao} id="selectconclusaofiltros">
                                    <option value="todas">Todas</option>
                                    <option value="setedias">Últimos 7 dias</option>
                                    <option value="trintadias">Últimos 30 dias</option>
                                    <option value="noventadias">Últimos 90 dias</option>
                                </select>
                            </div>
                            <div id="ordenarpor">
                                <p className="nomearea">Ordenar por:</p>
                                <select disabled={modoSelecao} onChange={evento => {
                                    const campo = evento.target.value

                                    setFiltros(anterior => ({
                                        ...anterior,
                                        ordenar_por: campo,
                                        ordem:
                                            campo === "nenhum" ? "nenhum" :
                                            campo === "prioridade" ? "menor" :
                                            campo === "criacao" || campo === "conclusao" ? "recente" :
                                            "pendentes"
                                    }))
                                }} value={filtros.ordenar_por} id="selectordenarporfiltros">
                                    <option value="nenhum">Nenhum</option>
                                    <option value="status">Status</option>
                                    <option value="prioridade">Prioridade</option>
                                    <option value="criacao">Data de criação</option>
                                    <option value="conclusao">Data de conclusão</option>
                                </select>
                            </div>
                            <div id="ordem">
                                <p className="nomearea">Ordem:</p>
                                <select disabled={modoSelecao} onChange={evento => {
                                    setFiltros(anterior => ({...anterior, ordem: evento.target.value}))
                                }} value={filtros.ordem} id="selectordemfiltros">
                                    {filtros.ordenar_por === "nenhum" ? (<option value="nenhum">Nenhum</option>) 
                                        : filtros.ordenar_por === "prioridade" ? (
                                            <>
                                                <option className="opcum" value="menor">Menor</option>
                                                <option className="opcdois" value="maior">Maior</option>
                                            </>
                                        ) : filtros.ordenar_por === "criacao" || filtros.ordenar_por === "conclusao" ? (
                                            <>
                                                <option className="opcum" value="recente">Mais recente</option>
                                                <option className="opcdois" value="antigo">Mais antiga</option>
                                            </>
                                        ) : (
                                            <>
                                                <option className="opcum" value="pendentes">Pendentes</option>
                                                <option className="opcdois" value="concluidas">Concluídas</option>
                                            </>
                                        )
                                    }
                                </select>
                            </div>
                        </div>
                    </div>
                    <div id="divreset" >
                        <button disabled={modoSelecao} onClick={() => {
                            setModalAberta(true)
                            setTipoExclusaoEmMassa("filtradas")
                            }} id="apagarfiltradas">
                            <i className="fa-solid fa-dumpster"></i> Apagar filtradas</button>
                        <button disabled={modoSelecao} onClick={() => setFiltros(filtrosPadrao)} id="resetarfiltros">
                            <i className="fa-solid fa-arrows-rotate"></i> Resetar
                        </button>
                    </div>
                </div>
            </div>
            
            <div id="mostrarestadotarefa"></div>
            <div id="divlista">
                
                <div className="elementoslista">
                    <div className="intermedirariaelementoslista">
                        <span className="nomearea">Lista de tarefas</span>
                        
                        <button className="menuselecao" onClick={() => {
                            {modoSelecao ? null : setMenuSelecaoAberto(anterior => !anterior)}
                            }}>Menu</button>
                        
                        <div className={`divselecionartarefas ${menuSelecaoAberto ? "aberto" : ""}`}>
                            <div className="intermediaria">
                                {!modoSelecao && (
                                    <button onClick={ativarModoSelecao}>
                                        Selecionar tarefas
                                    </button>
                                )}
                                {modoSelecao && (
                                    <>
                                        <button onClick={() => {
                                            {tarefasSelecionadas.length > 0 ? setModalAberta(true) : null}
                                            setTipoExclusaoEmMassa("selecao")
                                        }}>
                                            Excluir selecionadas
                                        </button>
                                        <button onClick={cancelarSelecao}>
                                            Cancelar
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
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

