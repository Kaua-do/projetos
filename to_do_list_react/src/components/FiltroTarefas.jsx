import { useTarefas } from "../context/useTarefas";

export function FiltrarTarefas() {
    const {filtro, setFiltro} = useTarefas()
    
    return (
        <div>
            <button className={filtro === 'todas' ? 'Ativo' : ''} onClick={() => setFiltro('todas')}>Todas</button>
            <button className={filtro === 'pendentes' ? 'Ativo' : ''} onClick={() => setFiltro('pendentes')}>Pendentes</button>
            <button className={filtro === 'concluidas' ? 'Ativo' : ''} onClick={() => setFiltro('concluidas')}>Concluídas</button>
        </div>
    )
}