import { useTarefas } from "../context/useTarefas";

export function ResumirTarefas() {
    const {tarefas, setTarefas} = useTarefas()

    const pendentes = tarefas.filter(tarefa => !tarefa.conclusao).length
    const concluidas = tarefas.filter(tarefa => tarefa.conclusao).length

    function limparConcluidas() {
        console.log(tarefas)
        setTarefas(tarefas.filter(tarefa => !tarefa.conclusao))
    }

    return (
        <div>
            <p>Tarefas pendentes: {pendentes}</p>
            <p>Tarefas concluídas: {concluidas}</p>
            <p>Tarefas totais: {tarefas.length}</p>
            <button onClick={limparConcluidas}>Limpar tarefas concluídas</button>
        </div>
    )
}