import { useState, useReducer, useEffect } from "react"
import { tarefasReducer } from "./TarefasReducer"
import { TarefasContext } from "./TarefasContext"
import { useUsuario } from "./useUsuario"
import { requisicaoAPI } from "../services/api"

export function TarefasProvider({children}) {
    const [tarefasCarregamentoErro, setTarefasCarregamentoErro] = useState("")

    const {token, sessaoRef} = useUsuario()

    const [tarefas, dispatch] = useReducer(
        tarefasReducer,
        []
    )

    useEffect(() => {
        let ativo = true
        const controller = new AbortController()

        async function carregarTarefas() {
            if (!token) {
                dispatch({ type: "LIMPAR_TAREFAS" })
                setTarefasCarregamentoErro("")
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
            }
        }

        carregarTarefas()

        return () => {
            ativo = false
            controller.abort()
        }
    }, [token])

    async function adicionarTarefa(dados) {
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

    async function excluirTarefa(id) {
        if (id === "9e94b1c9-1842-4a89-8b69-db713238ba41") {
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
        <TarefasContext.Provider value={{ tarefas, adicionarTarefa, excluirTarefa, alternarConclusao, salvarTarefa, alterarPrioridade, tarefasCarregamentoErro, dispatch}}>
            {children}
        </TarefasContext.Provider>
    )
}