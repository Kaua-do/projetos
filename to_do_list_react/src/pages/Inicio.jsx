import { useTarefas } from "../context/useTarefas"
import { useState } from "react"
import ListaTarefas from "./ListaTarefas"

export function Inicio() {
    const {adicionarTarefa} = useTarefas()

    const [titulo, setTitulo] = useState("")
    const [descricao, setDescricao] = useState("")
    const [data_prazo, setData_Prazo] = useState("")

    const [erroTitulo, setErroTitulo] = useState("")
    const [erroDescricao, setErroDescricao] = useState("")
    const [erroData_Prazo, setErroData_Prazo] = useState("")

    const [aberto, setAberto] = useState("")

    async function tentarAdicionarTarefa() {
        if (titulo.trim().length < 1) {
            setErroTitulo("Título não pode estar vazio")
            return
        }

        if (descricao.length > 150) {
            setErroDescricao("A descrição deve ter no máximo 150 caracteres.")
            return
        }
        
        const dados = {
            titulo: titulo.trim(),
            descricao: descricao.trim(),
            data_prazo: data_prazo || null
        }
        
        const sucesso = await adicionarTarefa(dados)

        if (sucesso) {
           setTitulo("")
           setDescricao("")
           setData_Prazo("")
        }
    }
    
    return (
        <div>
            <div id="areacriacao">
                <i className="fa-solid fa-circle-plus icon"></i>
                <span className="nomearea">Nova tarefa</span>
                <div className="campo titulo">
                    <input value={titulo} onChange={(evento) => {
                        setTitulo(evento.target.value)
                        setErroTitulo("")
                        }} type="text" id="titulo" maxLength="20" placeholder="Título da tarefa"/>
                    <div id="mensagenstitulo">
                        <div className="div-erro">
                            {erroTitulo ? <p id="errotitulo" className="erro">{erroTitulo}</p> : null}
                        </div>
                        <div className="div-contador">
                            <p id="contadortitulo" className={titulo.length === 20 ? "erro" : null}>{titulo.length}/20</p>
                        </div>
                    </div>
                </div>
                <div className="campo descricao">
                    <textarea value={descricao} onChange={(evento) => {
                        setDescricao(evento.target.value)
                        setErroDescricao("")
                        }} id="descricao" maxLength="150" placeholder="Descrição (Opicional)"></textarea>
                    <div id="mensagensdescricao">
                        <div className="div-erro">
                            {erroDescricao ? <p id="errodescricao" className="erro">{erroDescricao}</p> : null}
                        </div>
                        <div className="div-contador">
                            <p id="contadordescricao" className={descricao.length === 150 ? "erro" : null}>{descricao.length}/150</p>
                        </div>
                    </div>
                </div>
                <div className="campo data">
                    <p>Prazo (Opicional)</p>
                    <input value={data_prazo} onChange={(evento) => {
                        setData_Prazo(evento.target.value === "" ? null : evento.target.value)
                        setErroData_Prazo("")
                        }} type="date" id="data"/>
                    {erroData_Prazo ? <span id="msgerrodata" className="erro">{erroData_Prazo}</span> : null}
                </div>
                <button onClick={tentarAdicionarTarefa} id="adicionar">Adicionar</button>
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
                                <select id="selectstatusfiltros">
                                    <option value="todas">Todas</option>
                                    <option value="concluidas">Concluídas</option>
                                    <option value="pendentes">Pendentes</option>
                                </select>
                            </div>
                            <div id="prioridade">
                                <p className="nomearea">Prioridade:</p>
                                <select id="selectprioridadefiltros">
                                    <option value="todas">Todas</option>
                                    <option value="alta">Alta</option>
                                    <option value="media">Média</option>
                                    <option value="baixa">Baixa</option>
                                </select>
                            </div>
                            <div id="datacriacao">
                                <p className="nomearea">Data de Criação:</p>
                                <select id="selectcriacaofiltros">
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
                                <select id="selectconclusaofiltros">
                                    <option value="todas">Todas</option>
                                    <option value="setedias">Últimos 7 dias</option>
                                    <option value="trintadias">Últimos 30 dias</option>
                                    <option value="noventadias">Últimos 90 dias</option>
                                </select>
                            </div>
                            <div id="ordenarpor">
                                <p className="nomearea">Ordenar por:</p>
                                <select id="selectordenarporfiltros">
                                    <option value="nenhum">Nenhum</option>
                                    <option value="status">Status</option>
                                    <option value="prioridade">Prioridade</option>
                                    <option value="criacao">Data de criação</option>
                                    <option value="conclusao">Data de conclusão</option>
                                </select>
                            </div>
                            <div id="ordem">
                                <p className="nomearea">Ordem:</p>
                                <select id="selectordemfiltros">
                                    <option className="opcum" value="pendentes">Pendentes</option>
                                    <option className="opcdois" value="concluidas">Concluídas</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div id="divreset" >
                        <button id="apagarfiltradas">
                            <i className="fa-solid fa-dumpster"></i> Apagar filtradas</button>
                        <button id="resetarfiltros">
                            <i className="fa-solid fa-arrows-rotate"></i> Resetar
                        </button>
                    </div>
                </div>
            </div>

            <div id="mostrarestadotarefa"></div>
            <div id="divlista">
                <div className="elementoslista">
                    <i className="fa-solid fa-list-check icon"></i>
                    <span className="nomearea">Lista de tarefas</span>
                    <i className="fa-solid fa-ellipsis-vertical menuselecao"></i>
                    <div className="divselecionartarefas">
                        <div className="intermediaria"><button className="selecionartarefas">Selecionar tarefas</button></div>
                    </div>
                </div>
                <ListaTarefas />
            </div>
        </div>
    )
}

