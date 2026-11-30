import { Navigate, Outlet } from "react-router-dom";
import { useUsuario } from "../context/useUsuario";

export function RotaPublica() {
    const {usuario} = useUsuario()

    if (usuario) {
        return <Navigate to="/painel" replace />
    }

    return <Outlet />
}
