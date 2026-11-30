import { useContext } from "react"
import { TarefasContext } from "./TarefasContext"

export function useTarefas() {
    const contexto = useContext(TarefasContext)

    if (!contexto) {
        throw new Error("useTarefas deve ser usado dentro de TarefasProvider")
    }

    return contexto
}