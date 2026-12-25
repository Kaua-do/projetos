import { obterPerfilApi } from "../api/perfilApi.js"
import { definirUsuarioAtual } from "../estado/usuarioState.js"

async function inicializarUsuario(session) {
    const perfil = await obterPerfilApi()

    const usuario = {
        id: perfil.id,
        email: perfil.email,
        nome: perfil.nome
    }

    definirUsuarioAtual(usuario)

    return usuario
}

export {inicializarUsuario}