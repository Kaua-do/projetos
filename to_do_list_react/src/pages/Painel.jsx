import { Outlet } from "react-router-dom"
import { Perfil } from "./Perfil"

export function Painel() {
    return (
        <div>
            <Perfil />
            
            <Outlet />
        </div>
    )
}