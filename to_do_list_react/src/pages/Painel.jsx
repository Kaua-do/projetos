import { Outlet } from "react-router-dom"
import { Perfil } from "./Perfil"
import estilos from "../styles/perfil.module.css"

export function Painel() {
    return (
        <div id={estilos.paginatarefas}>
            <Perfil />
            
            <Outlet />
        </div>
    )
}