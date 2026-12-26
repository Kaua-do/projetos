import { useTarefas } from "../context/useTarefas";
import estilos from "../styles/tarefas.module.css"

export function ResumoTarefas() {
    const {tarefas} = useTarefas()

    const hoje = new Date()

    const ano = hoje.getFullYear()
    const mes = String(hoje.getMonth() + 1).padStart(2, "0")
    const dia = String(hoje.getDate()).padStart(2, "0")

    const total = tarefas.length
    const concluidas = tarefas.filter(tarefa => tarefa.status === "concluida").length
    const pendentes = tarefas.filter(tarefa => tarefa.status === "pendente").length
    const vencidas = tarefas.filter(tarefa => {
        
        const prazo = tarefa.data_prazo
        const dataAtual = `${ano}-${mes}-${dia}`

        return prazo < dataAtual
        
    }).length

    const porcentagemTarefasConcluidas = total > 0 ? (concluidas / total) * 100 : 0
    const porcentagemTarefasPendentes = total > 0 ? (pendentes / total) * 100 : 0
    const porcentagemTarefasVencidas = total > 0 ? (vencidas  / total) * 100 : 0

    return (
        <div className={estilos.divresumotarefas}>

            <div>
                <div className={estilos.fundotarefastotal}>
                    <div className={estilos.tarefastotal} style={{height: total < 1 ? "0%" : "100%"}}></div>
                </div>
                <span style={{color: "var(--cor-primaria)", fontWeight: "600"}}>Total: {total}</span>
            </div>

            <div>
                <div className={estilos.fundotarefasconcluidas}>
                    <div className={estilos.tarefasconcluidas} style={{height: porcentagemTarefasConcluidas}}></div>
                </div>
                <span style={{color: "#22c55e", fontWeight: "600"}}>Concluídas: {concluidas}</span>
            </div>

            <div>
                <div className={estilos.fundotarefaspendentes}>
                    <div className={estilos.tarefaspendentes} style={{height: porcentagemTarefasPendentes}}></div>
                </div>
                <span style={{color: "orange", fontWeight: "600"}}>Pendentes: {pendentes}</span>
            </div>

            <div>
                <div className={estilos.fundotarefasvencidas}>
                    <div className={estilos.tarefasvencidas} style={{height: porcentagemTarefasVencidas}}></div>
                </div>
                <span style={{color: "red", fontWeight: "600"}}>Vencidas: {vencidas}</span>
            </div>
        </div>
    )
}

export function BarraProgresso () {
    const {tarefas} = useTarefas()

    const total = tarefas.length
    const concluidas = tarefas.filter(tarefa => tarefa.status === "concluida").length
    const porcentagem = total > 0 ? (concluidas / total) * 100 : 0

    return (
        <div className={estilos.divprogresso}>
            <p className={estilos.progresso}>Progresso: {porcentagem.toFixed(0)}%</p>
            <div className={estilos.barrafundo}>
                <div
                    className={estilos.barrapreenchida}
                    style={{ width: `${porcentagem}%` }}
                />
            </div>
        </div>
    )
}