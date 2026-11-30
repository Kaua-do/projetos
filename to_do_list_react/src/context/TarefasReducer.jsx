export function tarefasReducer(estadoAtual, acao) {
    if (acao.type === "CARREGAR_TAREFAS") {
        return acao.tarefas
    }

    if (acao.type === "ADICIONAR_TAREFA") {
        return [...estadoAtual, acao.tarefa]
    }

    if (acao.type === "EXCLUIR_TAREFA") {
        return estadoAtual.filter(tarefa => tarefa.id !== acao.id)
    }

    if (acao.type === "ALTERNAR_CONCLUSAO") {
        return estadoAtual.map((tarefa) => tarefa.id === acao.tarefa.id ? acao.tarefa : tarefa)
    }

    if (acao.type === "SALVAR_TAREFA") {
        return estadoAtual.map((tarefa) => tarefa.id === acao.tarefa.id ? acao.tarefa : tarefa)
    }

    if (acao.type === "ALTERAR_PRIORIDADE") {
        return estadoAtual.map((tarefa) => tarefa.id === acao.tarefa.id ? acao.tarefa : tarefa)
    }

    return estadoAtual
}