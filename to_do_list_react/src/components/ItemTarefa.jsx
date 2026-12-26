import { useRef, useEffect } from "react";
import estilos from "../styles/tarefas.module.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faPenToSquare, faTrash, faFloppyDisk, faX,faExclamationCircle, faCircleCheck, faCalendarCheck, faCalendarDays} from "@fortawesome/free-solid-svg-icons"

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
    setMenuAbertoId,
    salvandoTarefa,
    tarefaRecemCriada,
    setTarefaRecemCriada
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

    useEffect(() => {
        if (tarefaRecemCriada) {
            setTimeout(() => {
                setTarefaRecemCriada("")
            }, 600);
        }
    }, [])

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
        <li id={estilos.tarefa} className={tarefaRecemCriada && tarefaRecemCriada === tarefa.id ? `${estilos.novatarefa} ${estilos.animacao}` : selecionada ? estilos.tarefamarcada : null} onClick={() => {modoSelecao ? alternarSelecao() : null}}>
            <div className={estilos.divcheckboxmenu}>
                <input
                    id={estilos.checkbox}
                    className={tarefa.status === "concluida" ? estilos.checkboxmarcado : ""}
                    type="checkbox"
                    disabled={modoSelecao}
                    checked={tarefa.status === "concluida"}
                    onChange={() => alternarConclusao(tarefa.id)}
                />
                <div className={estilos.menutarefa}>
                    <button
                        disabled={modoSelecao}
                        className={estilos.botaomenutarefa}
                        onClick={(evento) => {
                            evento.stopPropagation()
                            menuAbertoId === tarefa.id ? setMenuAbertoId(null) : setMenuAbertoId(tarefa.id)
                        }}
                    >
                        ⋮
                    </button>
                    
                    <div className={menuAbertoId === tarefa.id ? `${estilos.opcoesmenutarefa} ${estilos.aberto}` : estilos.opcoesmenutarefa}>
                        <button className={`${estilos.botaoopcaomenutarefa} ${estilos.titulotarefa}`} onClick={() => {
                            iniciarEdicao(tarefa, "titulo")
                            setMenuAbertoId(null)
                            }}><FontAwesomeIcon icon={faPenToSquare} className={estilos.iconeditar}  />Editar título</button>

                        <button className={`${estilos.botaoopcaomenutarefa} ${estilos.descricaotarefa}`} onClick={() => {
                            iniciarEdicao(tarefa, "descricao")
                            setMenuAbertoId(null)
                        }}><FontAwesomeIcon icon={faPenToSquare} className={estilos.iconeditar}  />Editar descrição</button>

                        <button className={`${estilos.botaoopcaomenutarefa} ${estilos.prazotarefa}`} onClick={() => {
                            if (tarefa.status === "concluida") {
                                setMenuAbertoId(null)
                                return
                            }
                            iniciarEdicao(tarefa, "data_prazo")
                            setMenuAbertoId(null)
                        }}><FontAwesomeIcon icon={faPenToSquare} className={estilos.iconeditar} />Editar prazo</button>

                        <button className={`${estilos.botaoopcaomenutarefa} ${estilos.excluirtarefa}`} onClick={() => {
                            setTarefaParaExcluir(tarefa)
                            setMenuAbertoId(null)
                        }}><FontAwesomeIcon icon={faTrash} className={estilos.iconexcluir}/>Excluir tarefa</button>
                    </div>
                    
                </div>
            </div>
            
            {edicao.id === tarefa.id && edicao.campo === "titulo" ? (
                <div className={estilos.divtitulo}>
                    <input
                        className={`${estilos.titulo} ${errosCampos.titulo ? estilos.campoinvalidotarefa : ""}`}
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

                    <button disabled={modoSelecao} className={estilos.salvar} onClick={async () => {
                        await tentarSalvarTarefa(tarefa.id, edicao.campo, textoEdicao)
                        }}>
                        <FontAwesomeIcon icon={faFloppyDisk} className={estilos.iconsave} />
                        {salvandoTarefa ? "Salvando..." : "Salvar"}
                    </button>

                    <button disabled={modoSelecao} className={estilos.cancelar} onClick={cancelarEdicao}> <FontAwesomeIcon icon={faX} className={estilos.iconcancelaredicao} />Cancelar</button>

                    <div id={estilos.mensagenstitulo}>
                        <div>
                            {errosCampos.titulo? <span className="erro">{errosCampos.titulo}</span> : null}
                        </div>
                        <div>
                            {edicao.id === tarefa.id ? edicao.campo === "titulo" ? <span className={textoEdicao.length === 20 ? "erro" : estilos.contadortitulo}>{textoEdicao.length}/20</span> : null : null}
                        </div>
                    </div>
                </div>
            ) : (
                <div className={estilos.divtitulo}>
                    <span id={estilos.titulo}>{tarefa.titulo}</span>
                </div>
            )}

            {edicao.id === tarefa.id && edicao.campo === "descricao" ? (
                <div className={estilos.divdescricao}>
                    <div className={estilos.elementosdescricao}>
                        <textarea
                            className={`${estilos.descricao} ${errosCampos.descricao ? estilos.campoinvalidotarefa : ""}`}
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
                        <div>
                            <button disabled={modoSelecao} className={estilos.salvar} onClick={async () => {
                                await tentarSalvarTarefa(tarefa.id, edicao.campo, textoEdicao)
                                }}>
                                <FontAwesomeIcon icon={faFloppyDisk} className={estilos.iconsave} />
                                {salvandoTarefa ? "Salvando..." : "Salvar"}
                            </button>
                            <button disabled={modoSelecao} className={estilos.cancelar} onClick={cancelarEdicao}> <FontAwesomeIcon icon={faX} className={estilos.iconcancelaredicao} />Cancelar</button>
                        </div>
                    </div>

                    <div id={estilos.mensagensdescricao}>
                        <div>
                            {errosCampos.descricao? <span className="erro">{errosCampos.descricao}</span> : null}
                        </div>
                        <div>
                            {edicao.id === tarefa.id ? edicao.campo === "descricao" ? <span className={textoEdicao.length === 150 ? "erro" : estilos.contadordescricao}>{textoEdicao.length}/150</span> : null : null}
                        </div>
                    </div>
                </div>
            ) : (
                <div className={estilos.divdescricao}>
                    <span id={estilos.descricao}>{tarefa.descricao}</span>
                </div>
            )}

            <div className={estilos.divprioridadestatus}>
                <select disabled={modoSelecao} id={estilos.conteudoprioridade} className={
                    tarefa.prioridade === "baixa" ? estilos.baixa : tarefa.prioridade === "media" ? estilos.media : tarefa.prioridade === "alta" && estilos.alta
                }  value={tarefa.prioridade} onChange={evento => tentarAlterarPrioridade(
                    tarefa.id,
                    evento.target.value
                )}>
                    <option value="baixa">Baixa</option>
                    <option value="media">Média</option>
                    <option value="alta">Alta</option>
                </select>
                <span id={estilos.conteudostatus} className={tarefa.status === "concluida" ? estilos.concluida : estilos.pendente}>{tarefa.status === "concluida" ? "Concluída" : "Pendente"}</span>
            </div>
                
            {edicao.id === tarefa.id && edicao.campo === "data_prazo" ? (
                <div>
                    <input
                        className={`${estilos.dataprazoedicao} ${errosCampos.data_prazo ? estilos.campoinvalidotarefa : ""}`}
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

                    <button disabled={modoSelecao} className={estilos.salvar} onClick={async () => {
                        await tentarSalvarTarefa(tarefa.id, edicao.campo, textoEdicao)
                        }}>
                        <FontAwesomeIcon icon={faFloppyDisk} className={estilos.iconsave} />
                        {salvandoTarefa ? "Salvando..." : "Salvar"}
                    </button>

                    <button disabled={modoSelecao} className={estilos.cancelar} onClick={cancelarEdicao}> <FontAwesomeIcon icon={faX} className={estilos.iconcancelaredicao} />Cancelar</button>

                    <div>
                        <div>
                            {errosCampos.data_prazo? <span className="erro">{errosCampos.data_prazo}</span> : null}
                        </div>
                    </div>
                </div>
            ) : (
                tarefa.data_prazo ? 
                <div>
                    {
                    verificarPrazo(tarefa.data_prazo) === "vencido" && tarefa.status === "pendente" ||
                    verificarPrazo(tarefa.data_prazo) === "vencido" && tarefa.data_prazo < tarefa.data_conclusao ? 
                    <span className={`${estilos.prazovencido} ${estilos.dataprazo}`}><FontAwesomeIcon icon={faExclamationCircle} className={estilos.iconprazovencido} />Prazo: {tarefa.data_prazo} Vencido</span> 
                    : 
                    verificarPrazo(tarefa.data_prazo) === "vence_hoje" && tarefa.status === "pendente" ? 
                    <span className={`${estilos.prazovencehoje} ${estilos.dataprazo}`}><FontAwesomeIcon icon={faCalendarDays} className={estilos.iconprazovencehoje} />Prazo: {tarefa.data_prazo} Vence hoje</span> 
                    : 
                    tarefa.status === "concluida" ?
                    <span className={`${estilos.concluido} ${estilos.dataprazo}`}><FontAwesomeIcon icon={faCalendarCheck} className={estilos.iconprazoconcluido} />Prazo: {tarefa.data_prazo} Concluído</span>
                    :
                    <span className={estilos.prazonormal}><FontAwesomeIcon icon={faCalendarDays} className={estilos.iconprazopendente} />Prazo: {tarefa.data_prazo}</span>
                    }
                </div>
                :
                null
            )}

            <div>
                <span className={estilos.datacriacao}><FontAwesomeIcon icon={faCalendarDays} className={estilos.iconprazo} />Criado em: {formatarData(tarefa.criado_em)}</span>
            </div>

            {tarefa.status === "concluida" ? (
                <div style={{display: "flex"}}>
                    <FontAwesomeIcon icon={faCircleCheck} className={estilos.iconconcluido} />
                    <span id={estilos.dataconclusao} className={estilos.concluido}>Concluída em: {formatarData(tarefa.data_conclusao)}</span>
                </div>
            ): null
            } 

            {apiErroTarefa.erro ? apiErroTarefa.id === tarefa.id ? <span className={estilos.erroapi}>{apiErroTarefa.erro}</span> : null : null}
        </li>
    )
}