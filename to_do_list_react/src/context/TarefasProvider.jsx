import { useState, useReducer, useEffect } from "react"
import { tarefasReducer } from "./TarefasReducer"
import { TarefasContext } from "./TarefasContext"
import { useUsuario } from "./useUsuario"
import { requisicaoAPI } from "../services/api"

export function TarefasProvider({children}) {
    const [tarefasErro, setTarefasErro] = useState("")

    const {token} = useUsuario()

    const [tarefas, dispatch] = useReducer(
        tarefasReducer,
        []
    )

    const [filtro, setFiltro] = useState("todas")

    useEffect(() => {
        token ? carregarTarefas() : null
    }, [token])

    async function carregarTarefas() {
        setTarefasErro("")

        try {
            const dados = await requisicaoAPI({
                endpoint: "/tarefas/",
                metodo: "GET",
                token
            })

            dispatch({
                type: "CARREGAR_TAREFAS",
                tarefas: dados
            })
        } catch (erro) {
            setTarefasErro(erro.message)
        }
    }

    async function adicionarTarefa(dados) {
        setTarefasErro("")

        try {
            const novaTarefa = await requisicaoAPI({
                endpoint: "/tarefas/",
                metodo: "POST",
                token,
                dados
            })

            dispatch({
                type: "ADICIONAR_TAREFA",
                tarefa: novaTarefa
            })

            return true

        } catch (erro) {
            setTarefasErro(erro.message)
        }
    }

    async function excluirTarefa(id) {
        try {
            await requisicaoAPI({
                endpoint: `/tarefas/${id}`,
                metodo: "DELETE",
                token
            })

            dispatch({
                type: "EXCLUIR_TAREFA",
                id
            })
        } catch (erro) {
            setTarefasErro(erro.message)
        }
    }

    async function alternarConclusao(id) {
        const tarefa = tarefas.find(tarefa => tarefa.id === id)

        if (!tarefa) return

        const novoStatus = tarefa.status === "concluida" ? "pendente" : "concluida"

        try {
            const dados = await requisicaoAPI({
                endpoint: `/tarefas/${id}/status`,
                metodo: "PATCH",
                dados: {
                    "status": novoStatus
                },
                token
            })

            dispatch({
                type: "ALTERNAR_CONCLUSAO",
                tarefa: dados
            })
        } catch (erro) {
            setTarefasErro(erro.message)
        }
    }

    async function salvarTarefa(id, campo, novoValor) {
        try {
            const dados = await requisicaoAPI({
                endpoint: `/tarefas/${id}`,
                metodo: "PUT",
                dados: {
                    [campo]:novoValor
                },
                token
            })

            dispatch({
                type: "SALVAR_TAREFA",
                tarefa: dados
            })
        } catch (erro) {    
            setTarefasErro(erro.message)
        }
    }

    async function alterarPrioridade(id, novaPrioridade) {
        try {
            const dados = await requisicaoAPI({
                endpoint: `/tarefas/${id}`,
                metodo: "PUT",
                dados: {
                    "prioridade": novaPrioridade
                },
                token
            })

            dispatch({
                type: "ALTERAR_PRIORIDADE",
                tarefa: dados
            })
        } catch (erro) {
            setTarefasErro(erro.message)
        }
    }

    return (
        <TarefasContext.Provider value={{ tarefas, filtro, setFiltro, adicionarTarefa, excluirTarefa, alternarConclusao, salvarTarefa, tarefasErro, alterarPrioridade }}>
            {children}
        </TarefasContext.Provider>
    )
}