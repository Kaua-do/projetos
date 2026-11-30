import { buscarUsuario } from "../services/api";
import { useState, useEffect } from "react";

export function TesteApi() {
    const [usuario, setUsuario] = useState(null)
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState(null)

    async function buscarDados() {
        setCarregando(true)
        setErro(null)
        setUsuario(null)

        try {
            const usuario = await buscarUsuario(1)

            setUsuario(usuario)
        } catch (erroRequisicao) {
            setErro(erroRequisicao)
        } finally {
            setCarregando(false)
        }
    }

    useEffect(() => {
        buscarDados()
    }, [])

    return (
        <div>
            {carregando ? (
                <p>Carregando usuário...</p>
            ) : erro ? (
                <>
                    <p>Erro ao buscar usuário.</p>
                    <button onClick={buscarDados}>
                        Tentar novamente
                    </button>
                </>
            ) : (
                <div>
                    <h2>{usuario.name}</h2>
                    <p>{usuario.email}</p>
                    <p>{usuario.address.city}</p>
                </div>
            )
            }
        </div>
    )
}