import { useRef, useEffect, useState } from "react";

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
    excluirTarefa,
    iniciarEdicao,
    salvarTarefa,
    cancelarEdicao,
    tentarAlterarPrioridade
}) {

    const {edicao, textoEdicao, setTextoEdicao} = dadosEdicao

    const inputEdicao = useRef(null)

    useEffect(() => {
        if (edicao.id === tarefa.id && inputEdicao.current) {
            inputEdicao.current.focus()
        }
    }, [edicao, tarefa.id])
    
    return (
        <li>
            <input
                id="checkbox"
                className={tarefa.status === "concluida" ? "checkboxmarcado" : null}
                type="checkbox"
                checked={tarefa.status === "concluida"}
                onChange={() => alternarConclusao(tarefa.id)}
            />

            {edicao.id === tarefa.id && edicao.campo === "titulo" ? (
                <div className="div-titulo">
                    <input
                        ref={inputEdicao}
                        type="text"
                        value={textoEdicao}
                        onChange={evento => setTextoEdicao(evento.target.value)}
                        onKeyDown={evento => {
                            if (evento.key === 'Enter') {
                                salvarTarefa(tarefa.id, edicao.campo, textoEdicao)
                            } 

                            if (evento.key === 'Escape') {
                                cancelarEdicao()
                            }
                        }}
                    />

                    <button className="salvar" onClick={() => salvarTarefa(tarefa.id, edicao.campo, textoEdicao)}>
                        Salvar
                    </button>

                    <button onClick={cancelarEdicao}>Cancelar</button>
                </div>
            ) : (
                <div className="div-titulo">
                    <span id="titulo">{tarefa.titulo}</span>

                    <button onClick={() => iniciarEdicao(tarefa, "titulo")}>
                        Editar
                    </button>
                </div>
            )}

            {edicao.id === tarefa.id && edicao.campo === "descricao" ? (
                <div className="div-descricao">
                    <input
                        ref={inputEdicao}
                        type="text"
                        value={textoEdicao}
                        onChange={evento => setTextoEdicao(evento.target.value)}
                        onKeyDown={evento => {
                            if (evento.key === 'Enter') {
                                salvarTarefa(tarefa.id, edicao.campo, textoEdicao)
                            } 

                            if (evento.key === 'Escape') {
                                cancelarEdicao()
                            }
                        }}
                    />

                    <button className="salvar" onClick={() => salvarTarefa(tarefa.id, edicao.campo, textoEdicao)}>
                        Salvar
                    </button>

                    <button onClick={cancelarEdicao}>Cancelar</button>
                </div>
            ) : (
                <div className="div-descricao">
                    <span id="descricao">{tarefa.descricao}</span>

                    <button onClick={() => iniciarEdicao(tarefa, "descricao")}>
                        Editar
                    </button>
                </div>
            )}

            <div className="div_prioridade-status">
                <select id="conteudoprioridade" className={tarefa.prioridade}  value={tarefa.prioridade} onChange={evento => tentarAlterarPrioridade(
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
                        onChange={evento => setTextoEdicao(evento.target.value)}
                        onKeyDown={evento => {
                            if (evento.key === 'Enter') {
                                salvarTarefa(tarefa.id, edicao.campo, textoEdicao)
                            } 

                            if (evento.key === 'Escape') {
                                cancelarEdicao()
                            }
                        }}
                    />

                    <button className="salvar" onClick={() => salvarTarefa(tarefa.id, edicao.campo, textoEdicao)}>
                        Salvar
                    </button>

                    <button onClick={cancelarEdicao}>Cancelar</button>
                </div>
            ) : (
                tarefa.data_prazo ? 
                <div className="div-prazo">
                    <span className="dataprazo">Prazo: {tarefa.data_prazo}</span>
                    <button onClick={() => iniciarEdicao(tarefa, "data_prazo")}>
                        Editar
                    </button>
                </div>
                :
                <div className="div-prazo">
                    <button onClick={() => iniciarEdicao(tarefa, "data_prazo")}>
                        Editar
                    </button>
                </div>
            )}

            <div>
                <span className="datacriacao">Criado em: {tarefa.criado_em}</span>
            </div>

            {tarefa.status === "concluida" ? (
                <div>
                    <span className="dataconclusao">Concluída em: {tarefa.data_conclusao}</span>
                </div>
            ): null
            }

            <button onClick={() => excluirTarefa(tarefa.id)}>
                Excluir
            </button>
        </li>
    )
}