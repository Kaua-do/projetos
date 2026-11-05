import { traduzirErro } from "../erros/tratamentoErro.js"
import { requisicaoApi } from "./http.js"
import { definirToken, obterToken, removerToken } from "../estado/tokenstate.js"

async function cadastrarUsuarioApi(email, senha, nome) {
    try {
        await requisicaoApi('/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nome,
                email,
                senha
            })
        })
    } catch (erro) {
        throw traduzirErro(erro, 'auth')
    }
}

async function entrarUsuarioApi(email, senha) {
    try {
        const formulario = new URLSearchParams()

        formulario.append('username', email)
        formulario.append('password', senha)

        const dados = await requisicaoApi('/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: formulario
        })

        definirToken(dados.access_token)

        return dados
    } catch (erro) {
        throw traduzirErro(erro, 'auth')
    }
}

async function sairUsuarioApi() {
    removerToken()
}

async function obterUsuarioLogadoApi() {
    try {
        return await requisicaoApi('/usuarios/me')
    } catch (erro) {
        throw traduzirErro(erro, 'auth')
    }
}

async function verificarSessionApi() {
    const token = obterToken()
    
    if (!token) {
        return null
    }

    try {
        const usuario = await obterUsuarioLogadoApi()

        return {
            access_token: token,
            token_type: 'bearer',
            user: usuario
        }
    } catch (erro) {
        if (erro.status === 401) {
            removerToken()
            return null
        }

        throw erro
    }
}

export {
    cadastrarUsuarioApi,
    entrarUsuarioApi,
    sairUsuarioApi,
    obterUsuarioLogadoApi,
    verificarSessionApi
}