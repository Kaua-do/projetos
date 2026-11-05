import {
    cadastrarUsuarioApi,
    entrarUsuarioApi,
    sairUsuarioApi,
    verificarSessionApi,
    obterUsuarioLogadoApi
} from "../api/authApi.js"

import { definirUsuarioAtual } from "../estado/usuarioState.js"

import { cancelarControleSessao } from "./sessaoTimer.js"

async function cadastrarUsuarioService(email, senha, nome) {
    await cadastrarUsuarioApi(email, senha, nome)
}

async function entrarUsuarioService(email, senha) {
    const dadosLogin = await entrarUsuarioApi(email, senha)

    const usuario = await obterUsuarioLogadoApi()

    definirUsuarioAtual(usuario)

    return {
        access_token: dadosLogin.access_token,
        token_type: dadosLogin.token_type,
        user: usuario
    }
}

async function sairUsuarioService() {
    await sairUsuarioApi()
    definirUsuarioAtual(null)

    window.location.href = './login.html'

    cancelarControleSessao()
}

async function verificarAcessoPagina() {
    try {
        const session = await verificarSessionApi()

        if (!session) {
            definirUsuarioAtual(null)
            window.location.href = './login.html'
            return null
        }

        definirUsuarioAtual(session.user)

        return session

    } catch (erro) {
        definirUsuarioAtual(null)
        throw erro
    }
}

export {
    cadastrarUsuarioService,
    entrarUsuarioService,
    verificarAcessoPagina,
    sairUsuarioService
}