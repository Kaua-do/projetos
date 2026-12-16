import { Navigate, Outlet } from "react-router-dom";
import { useUsuario } from "../context/useUsuario";

export function RotaProtegida() {
    const {usuario, carregandoSessao} = useUsuario()

    if (carregandoSessao) {
        return <p>Verificando sessão...</p>
    }

    if (!usuario) {
        return <Navigate to="/login" replace />
    } 
    
    return <Outlet />
    
}

