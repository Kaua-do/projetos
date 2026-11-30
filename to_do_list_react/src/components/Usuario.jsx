
import { useState, useEffect } from "react"

function Usuario() {
    const [usuario, setUsuario] = useState(null)
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState(false)

    async function buscarUsuario() {
        setCarregando(true)
        setErro(false)
        setUsuario(null)

        try {
            const resposta = await fetch("https://jsonplaceholder.typicode.com/users/1")

            if (!resposta.ok) {
                throw new Error("Erro ao buscar usuário")
            }

            const dados = await resposta.json()

            setUsuario(dados)
        } catch (erroRequisicao) {
            setErro(true)
        } finally {
            setCarregando(false)
        }
    }

    useEffect(() => {
        setUsuario(null)
        buscarUsuario()
    }, [])

    return (
        <div>
            {carregando ? (
                <p>Carregando usuário...</p>
            ) : erro ? (
                <>
                    <p>Erro ao buscar usuário.</p>
                    <button onClick={buscarUsuario}>
                        Tentar novamente
                    </button>
                </>
            ) : (
                <div>
                    <h2>{usuario.name}</h2>
                    <p>{usuario.email}</p>
                    <p>{usuario.address.city}</p>
                </div>
            )}
        </div>
    )
}

export default Usuario
