import { traduzirErro } from "../erros/tratamentoErro.js"
import { requisicaoApi } from "./http.js"

function converterTarefa(tarefa) {
    return {
        id: tarefa.id,
        titulo: tarefa.titulo,
        descricao: tarefa.descricao,
        prioridade: tarefa.prioridade,
        status: tarefa.status === 'concluida',
        dtCriacao: tarefa.criado_em,
        data: tarefa.data_prazo,
        dtConclusao: tarefa.data_conclusao,
        categoria: tarefa.categoria
    }
}

function converterDadosTarefa(tarefa) {
    const dados = {}

    if ('titulo' in tarefa) dados.titulo = tarefa.titulo
    if ('descricao' in tarefa) dados.descricao = tarefa.descricao
    if ('prioridade' in tarefa) dados.prioridade = tarefa.prioridade
    if ('data' in tarefa) dados.data_prazo = tarefa.data
    if ('categoria_id' in tarefa) dados.categoria_id = tarefa.categoria_id

    return dados
}

async function obterTarefasApi() {
    try {
        const tarefas = []
        let offset = 0
        const limite = 100

        while (true) {
            const pagina = await requisicaoApi(
                `/tarefas/?limit=${limite}&offset=${offset}`
            )

            tarefas.push(...pagina)

            if (pagina.length < limite) {
                break
            }

            offset += limite
        }

        return tarefas.map(converterTarefa)

    } catch (erro) {
        throw traduzirErro(erro, 'api')
    }
}

async function criarTarefaApi(tarefaNova) {
    try {
        const dados = {
            ...converterDadosTarefa(tarefaNova)
        }

        const tarefa = await requisicaoApi('/tarefas/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        })

        return converterTarefa(tarefa)

    } catch (erro) {
        throw traduzirErro(erro, 'api')
    }
}

async function deletarTarefaApi(id) {
    try {
        await requisicaoApi(`/tarefas/${id}`, {
            method: 'DELETE'
        })

    } catch (erro) {
        throw traduzirErro(erro, 'api')
    }
}

async function editarTarefaApi(id, tarefa) {
    try {
        const dados = converterDadosTarefa(tarefa)

        const tarefaAtualizada = await requisicaoApi(`/tarefas/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        })

        return converterTarefa(tarefaAtualizada)

    } catch (erro) {
        throw traduzirErro(erro, 'api')
    }
}

async function alterarStatusTarefaApi(id, status) {
    try {
        const tarefaAtualizada = await requisicaoApi(`/tarefas/${id}/status`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                status: status ? 'concluida' : 'pendente'
            })
        })

        return converterTarefa(tarefaAtualizada)

    } catch (erro) {
        throw traduzirErro(erro, 'api')
    }
}

export {
    obterTarefasApi,
    criarTarefaApi,
    deletarTarefaApi,
    editarTarefaApi,
    alterarStatusTarefaApi
}