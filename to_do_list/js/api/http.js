import { API_URL } from "../config/api.js"
import { obterToken } from "../estado/tokenstate.js"
import { encerrarSessao } from "../servicos/encerrarSessao.js"

async function requisicaoApi(endpoint, opcoes = {}) {
    const token = obterToken()

    const cabecalhos = {
        ...opcoes.headers
    }

    if (token) {
        cabecalhos.Authorization = `Bearer ${token}`
    }

    const resposta = await fetch(`${API_URL}${endpoint}`, {
        ...opcoes,
        headers: cabecalhos
    })

    let dados = null

    try {
        dados = await resposta.json()
    } catch {
        dados = null
    }

    if (!resposta.ok) {
        if (
            resposta.status === 401 &&
            token &&
            !endpoint.startsWith("/auth/")
        ) {
            encerrarSessao()
        }

        const erro = new Error(
            dados?.detail || 'Ocorreu um erro na comunicação com o servidor.'
        )

        erro.status = resposta.status
        erro.detalhes = dados?.detail

        throw erro
    }

    return dados
}

export { requisicaoApi }