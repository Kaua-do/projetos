import { useState, useReducer, useEffect } from "react"
import { tarefasReducer } from "./TarefasReducer"
import { TarefasContext } from "./TarefasContext"
import { useUsuario } from "./useUsuario"
import { requisicaoAPI } from "../services/api"

export function TarefasProvider({children}) {
    const [tarefasCarregamentoErro, setTarefasCarregamentoErro] = useState("")
    const [carregandoTarefas, setCarregandoTarefas] = useState(true)
    const {token, sessaoRef} = useUsuario()
    const [tarefas, dispatch] = useReducer(
        tarefasReducer,
        []
    )
    const listaVazia = tarefas.length === 0
    const [salvandoTarefa, setSalvandoTarefa] = useState(false)
    const [adicionandoTarefa, setAdicionandoTarefa] = useState(false)
    const [excluindoTarefa, setExcluindoTarefa] = useState(false)
    const [tarefaRecemCriada, setTarefaRecemCriada] = useState("")
    const [idParaAnimarTarefaParaExcluir, setIdParaAnimarTarefaParaExcluir] = useState(null)

    useEffect(() => {
        let ativo = true
        const controller = new AbortController()

        setCarregandoTarefas(true)

        async function carregarTarefas() {
            if (!token) {
                dispatch({ type: "LIMPAR_TAREFAS" })
                setTarefasCarregamentoErro("")
                setCarregandoTarefas(false)
                return
            }

            dispatch({ type: "LIMPAR_TAREFAS" })
            setTarefasCarregamentoErro("")

            const sessaoAtual = sessaoRef.current

            try {
                const dados = await requisicaoAPI({
                    endpoint: "/tarefas/",
                    metodo: "GET",
                    token,
                    signal: controller.signal
                })

                if (ativo && sessaoAtual === sessaoRef.current) {
                    dispatch({
                        type: "CARREGAR_TAREFAS",
                        tarefas: dados
                    })
                }
            } catch (erro) {
                if (
                    ativo &&
                    sessaoAtual === sessaoRef.current &&
                    erro.name !== "AbortError"
                ) {
                    setTarefasCarregamentoErro(erro.message)
                }
            } finally {
                if (ativo && sessaoAtual === sessaoRef.current) {
                    setCarregandoTarefas(false)
                }
            }
        }

        carregarTarefas()

        return () => {
            ativo = false
            controller.abort()
        }
    }, [token])

    async function adicionarTarefa(dados) {
        setAdicionandoTarefa(true)

        const sessaoAtual = sessaoRef.current

        try {
            const novaTarefa = await requisicaoAPI({
                endpoint: "/tarefas/",
                metodo: "POST",
                token,
                dados
            })

            if (sessaoAtual !== sessaoRef.current) {
                return {
                    sucesso: false,
                    erro: "A sessão foi alterada."
                }
            }

            dispatch({
                type: "ADICIONAR_TAREFA",
                tarefa: novaTarefa
            })

            setTarefaRecemCriada(novaTarefa.id)

            return {
                sucesso: true
            }

        } catch (erro) {
            return {
                sucesso: false,
                erro: erro.message
            }
        } finally {
            setAdicionandoTarefa(false)
        }
    }

    async function excluirTarefa(id) {
        setExcluindoTarefa(true)

        if (id === "9e94b1c9-1842-4a89-8b69-db713238ba41") {
            setExcluindoTarefa(false)
            return {
                sucesso: false,
                erro: 'Testando erro exclusão'
            }
        }

        const sessaoAtual = sessaoRef.current

        try {
            await requisicaoAPI({
                endpoint: `/tarefas/${id}`,
                metodo: "DELETE",
                token
            })

            if (sessaoAtual !== sessaoRef.current) {
                return {
                    sucesso: false,
                    erro: "A sessão foi alterada."
                }
            }

            dispatch({
                type: "EXCLUIR_TAREFA",
                id
            })

            return {
                sucesso: true
            }
        } catch (erro) {
            return {
                sucesso: false,
                erro: erro.message
            }
        } finally {
            setExcluindoTarefa(false)
        }
    }

    async function alternarConclusao(id) {
        const tarefa = tarefas.find(tarefa => tarefa.id === id)

        if (!tarefa) return {
            sucesso: false,
            erro: "Tarefa não encontrada."
        }

        const novoStatus = tarefa.status === "concluida" ? "pendente" : "concluida"

        const sessaoAtual = sessaoRef.current

        try {
            const dados = await requisicaoAPI({
                endpoint: `/tarefas/${id}/status`,
                metodo: "PATCH",
                dados: {
                    "status": novoStatus
                },
                token
            })

            if (sessaoAtual !== sessaoRef.current) {
                return {
                    sucesso: false,
                    erro: "A sessão foi alterada."
                }
            }

            dispatch({
                type: "ALTERNAR_CONCLUSAO",
                tarefa: dados
            })

            return {
                sucesso: true
            }
        } catch (erro) {
            return {
                sucesso: false,
                erro: erro.message
            }
        }
    }

    async function salvarTarefa(id, campo, novoValor) {
        setSalvandoTarefa(true)
        
        const sessaoAtual = sessaoRef.current

        try {
            const dados = await requisicaoAPI({
                endpoint: `/tarefas/${id}`,
                metodo: "PUT",
                dados: {
                    [campo]:novoValor
                },
                token
            })

            if (sessaoAtual !== sessaoRef.current) {
                return {
                    sucesso: false,
                    erro: "A sessão foi alterada."
                }
            }

            dispatch({
                type: "SALVAR_TAREFA",
                tarefa: dados
            })

            return {
                sucesso: true
            }
        } catch (erro) {    
            return {
                sucesso: false,
                erro: erro.message
            }
        } finally {
            setSalvandoTarefa(false)
        }
    }

    async function alterarPrioridade(id, novaPrioridade) {
        const sessaoAtual = sessaoRef.current

        try {
            const dados = await requisicaoAPI({
                endpoint: `/tarefas/${id}`,
                metodo: "PUT",
                dados: {
                    "prioridade": novaPrioridade
                },
                token
            })

            if (sessaoAtual !== sessaoRef.current) {
                return {
                    sucesso: false,
                    erro: "A sessão foi alterada."
                }
            }

            dispatch({
                type: "ALTERAR_PRIORIDADE",
                tarefa: dados
            })

            return {
                sucesso: true
            }
        } catch (erro) {
            return {
                sucesso: false,
                erro: erro.message
            }
        }
    }

    return (
        <TarefasContext.Provider value={{ tarefas, adicionarTarefa, excluirTarefa, alternarConclusao, salvarTarefa, alterarPrioridade, tarefasCarregamentoErro, dispatch, carregandoTarefas, listaVazia, salvandoTarefa, adicionandoTarefa, excluindoTarefa, tarefaRecemCriada, setTarefaRecemCriada }}>
            {children}
        </TarefasContext.Provider>
    )
}