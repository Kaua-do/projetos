import { useRef, useEffect } from "react";

export function BarraProgresso ({tarefas}) {
    const total = tarefas.length
    const concluidas = tarefas.filter(tarefa => tarefa.status === "concluida").length
    const porcentagem = total > 0 ? (concluidas / total) * 100 : 0

    return (
        <div>
            <p>{porcentagem.toFixed(0)}% concluída</p>
            <div className="barra-fundo">
                <div
                    className="barra-preenchida"
                    style={{ width: `${porcentagem}%` }}
                />
            </div>
            <p>Tarefas concluídas: {concluidas} de {total}</p>
        </div>
    )
}

export function ItemTarefa({
    tarefa,
    dadosEdicao,
    alternarConclusao,
    iniciarEdicao,
    tentarSalvarTarefa,
    cancelarEdicao,
    tentarAlterarPrioridade,
    apiErroTarefa,
    errosCampos,
    setErrosCampos,
    modoSelecao,
    selecionada,
    alternarSelecao,
    setTarefaParaExcluir,
    menuAbertoId,
    setMenuAbertoId
}) {

    const {edicao, textoEdicao, setTextoEdicao} = dadosEdicao

    const inputEdicao = useRef(null)

    function formatarData(dataRecebida) {
        const data = new Date(dataRecebida)

        const ano = data.getFullYear()
        const mes = String(data.getMonth() + 1).padStart(2, "0")
        const dia = String(data.getDate()).padStart(2, "0")
        
        return `${ano}-${mes}-${dia}`
    }

    useEffect(() => {
        if (edicao.id === tarefa.id && inputEdicao.current) {
            inputEdicao.current.focus()
        }
    }, [edicao, tarefa.id])

    function verificarPrazo(data) {
        const dataAtual = new Date()

        const ano = dataAtual.getFullYear()
        const mes = String(dataAtual.getMonth() + 1).padStart(2, "0")
        const dia = String(dataAtual.getDate()).padStart(2, "0")

        const hoje = `${ano}-${mes}-${dia}`

        if (data < hoje) {
            return "vencido"
        }

        if (data === hoje) {
            return "vence_hoje"
        }

        return "no_prazo"   

    }
        
    return (
        <li className={selecionada ? "tarefa selecionada" : "tarefa"} onClick={() => {modoSelecao ? alternarSelecao() : null}}>
            <div className="div-checkbox-menu">
                <input
                    className={tarefa.status === "concluida" ? "checkbox checkboxmarcado" : "checkbox"}
                    type="checkbox"
                    disabled={modoSelecao}
                    checked={tarefa.status === "concluida"}
                    onChange={() => alternarConclusao(tarefa.id)}
                />
                <div className="menu-tarefa">
                    <button
                        disabled={modoSelecao}
                        className="botao-menu-tarefa"
                        onClick={(evento) => {
                            evento.stopPropagation()
                            menuAbertoId === tarefa.id ? setMenuAbertoId(null) : setMenuAbertoId(tarefa.id)
                        }}
                    >
                        ⋮
                    </button>
                    
                    <div className={`opcoes-menu-tarefa ${menuAbertoId === tarefa.id ? 'aberto' : ''}`}>
                        <button className="botao-opcao-menu-tarefa titulotarefa" onClick={() => {
                            iniciarEdicao(tarefa, "titulo")
                            setMenuAbertoId(null)
                            }}>Editar título</button>

                        <button className="botao-opcao-menu-tarefa descricaotarefa" onClick={() => {
                            iniciarEdicao(tarefa, "descricao")
                            setMenuAbertoId(null)
                        }}>Editar descrição</button>

                        <button className="botao-opcao-menu-tarefa prazotarefa" onClick={() => {
                            iniciarEdicao(tarefa, "data_prazo")
                            setMenuAbertoId(null)
                        }}>Editar prazo</button>

                        <button className="botao-opcao-menu-tarefa excluirtarefa" onClick={() => {
                            setTarefaParaExcluir(tarefa)
                            setMenuAbertoId(null)
                        }}>Excluir tarefa</button>
                    </div>
                    
                </div>
            </div>
            
            {edicao.id === tarefa.id && edicao.campo === "titulo" ? (
                <div className="div-titulo">
                    <input
                        className="titulo"
                        ref={inputEdicao}
                        type="text"
                        maxLength={20}
                        value={textoEdicao}
                        onChange={evento => {
                            setTextoEdicao(evento.target.value)
                            setErrosCampos(anterior => ({...anterior, titulo: ""}))
                        }}
                        onKeyDown={async evento => {
                            if (evento.key === 'Enter') {
                                await tentarSalvarTarefa(tarefa.id, edicao.campo, textoEdicao)
                            } 

                            if (evento.key === 'Escape') {
                                cancelarEdicao()
                            }
                        }}
                    />

                    <button disabled={modoSelecao} className="salvar" onClick={async () => {
                        await tentarSalvarTarefa(tarefa.id, edicao.campo, textoEdicao)
                        }}>
                        Salvar
                    </button>

                    <button disabled={modoSelecao} className="cancelar" onClick={cancelarEdicao}>Cancelar</button>

                    <div id="mensagenstitulo">
                        <div>
                            {errosCampos.titulo? <span className="erro">{errosCampos.titulo}</span> : null}
                        </div>
                        <div>
                            {edicao.id === tarefa.id ? edicao.campo === "titulo" ? <span className={textoEdicao.length === 20 ? "erro" : "contadortitulo"}>{textoEdicao.length}/20</span> : null : null}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="div-titulo">
                    <span id="titulo">{tarefa.titulo}</span>
                </div>
            )}

            {edicao.id === tarefa.id && edicao.campo === "descricao" ? (
                <div className="div-descricao">
                    <div className="elementosdescricao">
                        <textarea
                            className="descricao"
                            ref={inputEdicao}
                            type="text"
                            maxLength={150}
                            value={textoEdicao}
                            onChange={evento => {
                                setTextoEdicao(evento.target.value)
                                setErrosCampos(anterior => ({...anterior, descricao: ""}))
                            }}
                            onKeyDown={async evento => {
                                if (evento.key === 'Enter') {
                                    await tentarSalvarTarefa(tarefa.id, edicao.campo, textoEdicao)
                                }
                                if (evento.key === 'Escape') {
                                    cancelarEdicao()
                                }
                            }}
                        />
                        <button disabled={modoSelecao} className="salvar" onClick={async () => {
                            await tentarSalvarTarefa(tarefa.id, edicao.campo, textoEdicao)
                            }}>
                            Salvar
                        </button>
                        <button disabled={modoSelecao} className="cancelar" onClick={cancelarEdicao}>Cancelar</button>
                    </div>

                    <div id="mensagensdescricao">
                        <div>
                            {errosCampos.descricao? <span className="erro">{errosCampos.descricao}</span> : null}
                        </div>
                        <div>
                            {edicao.id === tarefa.id ? edicao.campo === "descricao" ? <span className={textoEdicao.length === 150 ? "erro" : "contadordescricao"}>{textoEdicao.length}/150</span> : null : null}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="div-descricao">
                    <span id="descricao">{tarefa.descricao}</span>
                </div>
            )}

            <div className="div_prioridade-status">
                <select disabled={modoSelecao} id="conteudoprioridade" className={tarefa.prioridade}  value={tarefa.prioridade} onChange={evento => tentarAlterarPrioridade(
                    tarefa.id,
                    evento.target.value
                )}>
                    <option value="baixa">Baixa</option>
                    <option value="media">Média</option>
                    <option value="alta">Alta</option>
                </select>
                <span id="conteudostatus" className={tarefa.status}>{tarefa.status === "concluida" ? "Concluída" : "Pendente"}</span>
            </div>

            {edicao.id === tarefa.id && edicao.campo === "data_prazo" ? (
                <div>
                    <input
                        ref={inputEdicao}
                        type="date"
                        value={textoEdicao}
                        onChange={evento => {
                            setTextoEdicao(evento.target.value)
                            setErrosCampos(anterior => ({...anterior, data_prazo: ""}))
                        }}
                        onKeyDown={async evento => {
                            if (evento.key === 'Enter') {
                                await tentarSalvarTarefa(tarefa.id, edicao.campo, textoEdicao)
                            } 

                            if (evento.key === 'Escape') {
                                cancelarEdicao()
                            }
                        }}
                    />

                    <button disabled={modoSelecao} className="salvar" onClick={async () => {
                        await tentarSalvarTarefa(tarefa.id, edicao.campo, textoEdicao)
                        }}>
                        Salvar
                    </button>

                    <button disabled={modoSelecao} className="cancelar" onClick={cancelarEdicao}>Cancelar</button>

                    <div>
                        <div>
                            {errosCampos.data_prazo? <span className="erro">{errosCampos.data_prazo}</span> : null}
                        </div>
                    </div>
                </div>
            ) : (
                tarefa.data_prazo ? 
                <div className="div-prazo">
                    {
                    verificarPrazo(tarefa.data_prazo) === "vencido" && tarefa.status === "pendente" ||
                    verificarPrazo(tarefa.data_prazo) === "vencido" && tarefa.data_prazo < tarefa.data_conclusao ? 
                    <span id="dataprazo" className="prazovencido">Prazo: {tarefa.data_prazo} Vencido</span> 
                    : 
                    verificarPrazo(tarefa.data_prazo) === "vence_hoje" && tarefa.status === "pendente" ? 
                    <span id="dataprazo" className="prazovencehoje">Prazo: {tarefa.data_prazo} Vence hoje</span> 
                    : 
                    tarefa.status === "concluida" ?
                    <span id="dataprazo">Prazo: {tarefa.data_prazo} Concluído</span>
                    :
                    <span id="dataprazo">Prazo: {tarefa.data_prazo}</span>
                    }
                </div>
                :
                null
            )}

            <div>
                <span className="datacriacao">Criado em: {formatarData(tarefa.criado_em)}</span>
            </div>

            {tarefa.status === "concluida" ? (
                <div>
                    <span className="dataconclusao">Concluída em: {formatarData(tarefa.data_conclusao)}</span>
                </div>
            ): null
            }

            {apiErroTarefa.erro ? apiErroTarefa.id === tarefa.id ? <span className="erroapi">{apiErroTarefa.erro}</span> : null : null}
        </li>
    )
}