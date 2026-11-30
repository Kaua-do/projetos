import { Outlet } from "react-router-dom"
import { useUsuario } from "../context/useUsuario"
import { Perfil } from "./Perfil"

export function Painel() {
    const {Logout} = useUsuario()

    return (
        <div>
            <Perfil />
            
            <Outlet />
        </div>
    )
}