
let refreshTokenAtual = null
let atualizarTokens = null
let aoFalharRefresh = null
let renovacaoEmAndamento = null

export function configurarRenovacao(
    refreshToken,
    callbackAtualizarTokens,
    callbackFalha
) {
    refreshTokenAtual = refreshToken
    atualizarTokens = callbackAtualizarTokens
    aoFalharRefresh = callbackFalha
}

function renovarTokens() {
    if (renovacaoEmAndamento) {
        return renovacaoEmAndamento
    }

    renovacaoEmAndamento = (async () => {
        if (!refreshTokenAtual) {
            throw new Error("Refresh token não disponível.")
        }

        const url = `${import.meta.env.VITE_API_URL}/auth/refresh`

        const resposta = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                refresh_token: refreshTokenAtual
            })
        })

        const dados = await resposta.json()

        if (!resposta.ok) {
            throw new Error(
                typeof dados?.detail === "string"
                    ? dados.detail
                    : "Não foi possível renovar a sessão."
            )
        }

        if (!dados?.access_token || !dados?.refresh_token) {
            throw new Error(
                "O servidor não retornou os tokens necessários."
            )
        }

        refreshTokenAtual = dados.refresh_token

        atualizarTokens?.(
            dados.access_token,
            dados.refresh_token
        )

        return dados.access_token
    })().finally(() => {
        renovacaoEmAndamento = null
    })

    return renovacaoEmAndamento
}

export async function requisicaoAPI(requisicao) {
    const {
        endpoint,
        metodo,
        dados,
        token,
        formulario = false,
        signal
    } = requisicao

    const url = `${import.meta.env.VITE_API_URL}${endpoint}`

    async function executarRequisicao(tokenAtual) {
        const opcoes = {
            method: metodo,
            headers: {
                ...(dados ? {
                    "Content-type": formulario
                        ? "application/x-www-form-urlencoded"
                        : "application/json"
                } : {}),
                ...(tokenAtual
                    ? { Authorization: `Bearer ${tokenAtual}` }
                    : {})
            },
            ...(dados
                ? formulario
                    ? { body: new URLSearchParams(dados) }
                    : { body: JSON.stringify(dados) }
                : {}),
            signal
        }

        const resposta = await fetch(url, opcoes)

        const texto = await resposta.text()

        let dadosResposta = null

        try {
            dadosResposta = texto ? JSON.parse(texto) : null
        } catch {
            // O conteúdo não era um JSON válido.
        }

        return {
            resposta,
            texto,
            dadosResposta
        }
    }

    let resultado = await executarRequisicao(token)

    // Se recebeu 401, tenta renovar o access token.
    if (
        resultado.resposta.status === 401 &&
        token &&
        endpoint !== "/auth/refresh"
    ) {
        let novoAccessToken

        try {
            novoAccessToken = await renovarTokens()
            
        } catch (erro) {
            aoFalharRefresh?.()

            throw new Error(
                "Sua sessão expirou. Faça login novamente."
            )
        }

        resultado = await executarRequisicao(novoAccessToken)
    }

    const {
        resposta,
        texto,
        dadosResposta
    } = resultado

    if (!resposta.ok) {
        const mensagem =
            typeof dadosResposta?.detail === "string" &&
            dadosResposta.detail.trim()
                ? dadosResposta.detail
                : "Não foi possível concluir a operação."

        throw new Error(mensagem)
    }

    if (texto && dadosResposta === null) {
        throw new Error(
            "O servidor retornou uma resposta inválida."
        )
    }

    return dadosResposta
}

    