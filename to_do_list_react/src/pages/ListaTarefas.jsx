import { useState } from "react";
import {ItemTarefa, BarraProgresso} from "../components/ItemTarefa";
import {useTarefas} from "../context/useTarefas";

function ListaTarefas() {
    const {tarefas, filtro, adicionarTarefa, excluirTarefa, alternarConclusao, salvarTarefa, tarefasErro, alterarPrioridade} = useTarefas()

    let tarefasFiltradas = tarefas
    
    if (filtro === 'pendentes') {
        tarefasFiltradas = tarefas.filter(tarefa => tarefa.status === "pendente")
    }

    if (filtro === 'concluidas') {
        tarefasFiltradas = tarefas.filter(tarefa => tarefa.status === "concluida")
    }

    function tentarExcluirTarefa(id) {
        excluirTarefa(id)

        if (idEditando === id) {
            setIdEditando(null)
            setTextoEdicao("")
        }
    }

    function tentarAlternarConclusao(id) {
        alternarConclusao(id)
    }

    const [edicao, setEdicao] = useState({
        id: null,
        campo: null
    })

    const [textoEdicao, setTextoEdicao] = useState("")

    function iniciarEdicao(tarefa, campo) {
        setEdicao({
            id: tarefa.id,
            campo: campo
        })

        setTextoEdicao(tarefa[campo] ?? "")
    }

    async function tentarSalvarTarefa(id, campo, novoTexto) {
        if (novoTexto.trim().length < 1 && campo === "titulo") {
            return
        }
        
        if (novoTexto === "" && campo === "data_prazo") {
            novoTexto = null
        }

        await salvarTarefa(id, campo, novoTexto)

        setEdicao({
            id: null,
            campo: null
        })
        
        setTextoEdicao("")
    }

    function cancelarEdicao() {
        setEdicao({
            id: null,
            campo: null
        })
        setTextoEdicao("")
    }

    const dadosEdicao = {
        edicao,
        textoEdicao,
        setTextoEdicao
    }

    function tentarAlterarPrioridade(id, novaPrioridade) {
        alterarPrioridade(id, novaPrioridade)
    }

            <div>
                <BarraProgresso
                    tarefas={tarefas}
                />
            </div>
    return (
        <div>
            
            <ul id="lista">
                {tarefasFiltradas.map((tarefa) => (
                    <ItemTarefa
                        key={tarefa.id}
                        tarefa={tarefa}
                        dadosEdicao={dadosEdicao}
                        alternarConclusao={tentarAlternarConclusao}
                        excluirTarefa={tentarExcluirTarefa}
                        iniciarEdicao={iniciarEdicao}
                        salvarTarefa={tentarSalvarTarefa}
                        cancelarEdicao={cancelarEdicao}
                        tentarAlterarPrioridade={tentarAlterarPrioridade}
                    />
                ))}
            </ul>
            {tarefasErro ? <p>{tarefasErro}</p> : null}
        </div> 
    )
}

export default ListaTarefas

