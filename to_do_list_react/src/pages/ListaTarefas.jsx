import { useEffect, useState, useCallback } from "react";
import {ItemTarefa} from "../components/ItemTarefa";
import {useTarefas} from "../context/useTarefas";
import estilos from "../styles/tarefas.module.css"
import { motion, AnimatePresence } from "framer-motion";

function ListaTarefas({
    modoSelecao,
    tarefasSelecionadas,
    setTarefasSelecionadas,
    cancelarEdicaoAtual,
    tarefasFiltradasEOrdenadas,
    setTarefaParaExcluir,
    limparEdicaoAtual,
    setLimparEdicaoAtual,
    pegarDataAtual
}) {
    const {alternarConclusao, salvarTarefa, alterarPrioridade, tarefasCarregamentoErro, carregandoTarefas, listaVazia, salvandoTarefa, tarefaRecemCriada, setTarefaRecemCriada} = useTarefas()

    const [menuAbertoId, setMenuAbertoId] = useState(null)

    const [edicao, setEdicao] = useState({
        id: null,
        campo: null
    })
    
    const [textoEdicao, setTextoEdicao] = useState("")

    const dadosEdicao = {
        edicao,
        textoEdicao,
        setTextoEdicao
    }

    const cancelarEdicao = useCallback(() => {
        setErrosCampos({
            titulo: "",
            descricao: "",
            data_prazo: ""
        })

        setEdicao({
            id: null,
            campo: null
        })

        setTextoEdicao("")
    }, [])

    useEffect(() => {
        if (limparEdicaoAtual) {
            cancelarEdicao()
            setLimparEdicaoAtual(false)
        }}, [limparEdicaoAtual, cancelarEdicao])

    useEffect(() => {
        function fecharMenus(evento) {
            if (!evento.target.closest(".menu-tarefa")) {
                setMenuAbertoId(null)
            }
        }

        document.addEventListener("click", fecharMenus)

        return () => {
            document.removeEventListener("click", fecharMenus)
        }
    
    }, [])

    useEffect(() => {
        if (modoSelecao) {
            setMenuAbertoId(null)
        }
    }, [modoSelecao])

    function alternarSelecao(id) {
        setTarefasSelecionadas(anterior => {
            if (anterior.includes(id)) {
                return anterior.filter(idSelecionado => idSelecionado !== id)
            }

            return [...anterior, id]
        })
    }

    useEffect(() => {
        if (cancelarEdicaoAtual) {
            cancelarEdicao()
        }
    }, [cancelarEdicaoAtual, cancelarEdicao])

    async function tentarAlternarConclusao(id) {
        setApiErroTarefa({
            id: "",
            erro: ""
        })

        const resposta = await alternarConclusao(id)

        if (!resposta.sucesso) {
            setApiErroTarefa({
                id,
                erro: resposta.erro
            })
        }
    }

    function iniciarEdicao(tarefa, campo) {
        setEdicao({
            id: tarefa.id,
            campo: campo
        })
        
        setTextoEdicao(tarefa[campo] ?? "")
    }

    const [errosCampos, setErrosCampos] = useState({
        titulo: "",
        descricao: "",
        data_prazo: ""
    })

    const [apiErroTarefa, setApiErroTarefa] = useState({
        id: "",
        erro: ""
    })

    async function tentarSalvarTarefa(id, campo, novoTexto) {
        setApiErroTarefa({
            id: "",
            erro: ""
        })

        if (campo === "titulo" && novoTexto.trim().length < 1) {
            setErrosCampos(anterior => ({...anterior, titulo: "Título não pode estar vazio"}))
            return
        }
        
        if (novoTexto === "" && campo === "data_prazo") {
            novoTexto = null
        } 

        if (novoTexto && campo === "data_prazo") {
            const dataAtualFormatada = pegarDataAtual()
            
            if (novoTexto < dataAtualFormatada) {
                setErrosCampos(anterior => ({...anterior, data_prazo: "Digite uma data de prazo válida."}))
                return
            }
        }

        const resposta = await salvarTarefa(id, campo, novoTexto)

        if (!resposta.sucesso) {
            setApiErroTarefa({
                id,
                erro: resposta.erro
            })

            return
        }

        setErrosCampos({
            titulo: "",
            descricao: "",
            data_prazo: ""
        })

        setApiErroTarefa({
            id: "",
            erro: ""
        })

        setEdicao({
            id: null,
            campo: null
        })
        
        setTextoEdicao("")
    }

    async function tentarAlterarPrioridade(id, novaPrioridade) {
        setApiErroTarefa({
            id: "",
            erro: ""
        })

        const resposta = await alterarPrioridade(id, novaPrioridade)

        if (!resposta.sucesso) {
            setApiErroTarefa({
                id,
                erro: resposta.erro
            })
        }
    }

    return (
        <div>
            {carregandoTarefas ? <span>Carregando tarefas...</span> : tarefasCarregamentoErro ? <span>{tarefasCarregamentoErro}</span> : listaVazia ? <span>Nenhuma tarefa criada.</span> : null}

            <ul id={estilos.lista}>
                <AnimatePresence>
                    {tarefasFiltradasEOrdenadas.map((tarefa) => (
                        <motion.li
                        key={tarefa.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ 
                            opacity: 0,
                            x: 200,
                            width: "calc(100% - 200px)"
                        }}
                        transition={{ 
                            duration: 0.26,
                            layout: { duration: 0.4, ease: "easeInOut"}
                        }}
                        >
                            <ItemTarefa
                                key={tarefa.id}
                                tarefa={tarefa}
                                dadosEdicao={dadosEdicao}
                                alternarConclusao={tentarAlternarConclusao}
                                iniciarEdicao={iniciarEdicao}
                                tentarSalvarTarefa={tentarSalvarTarefa}
                                cancelarEdicao={cancelarEdicao}
                                tentarAlterarPrioridade={tentarAlterarPrioridade}
                                apiErroTarefa={apiErroTarefa}
                                errosCampos={errosCampos}
                                setErrosCampos={setErrosCampos}
                                modoSelecao={modoSelecao}
                                selecionada={tarefasSelecionadas.includes(tarefa.id)}
                                alternarSelecao={() => alternarSelecao(tarefa.id)}
                                setTarefaParaExcluir={setTarefaParaExcluir}
                                menuAbertoId={menuAbertoId}
                                setMenuAbertoId={setMenuAbertoId}
                                salvandoTarefa={salvandoTarefa}
                                tarefaRecemCriada={tarefaRecemCriada}
                                setTarefaRecemCriada={setTarefaRecemCriada}
                            />
                        </motion.li>
                    ))} 
                </AnimatePresence>
                
            </ul>
        </div> 
    )
}

export default ListaTarefas

