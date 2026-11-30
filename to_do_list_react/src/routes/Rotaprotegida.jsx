import { Navigate, Outlet } from "react-router-dom";
import { useUsuario } from "../context/useUsuario";

export function RotaProtegida() {
    const {usuario} = useUsuario()

    if (!usuario) {
        return <Navigate to="/login" replace />
    } 
    
    return <Outlet />
    
}

