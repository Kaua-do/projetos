const API_URL = "http://127.0.0.1:8000"

export async function requisicaoAPI(requisicao) {
    const {endpoint, metodo, dados, token, formulario=false, signal} = requisicao

    const url = `${API_URL}${endpoint}`

    const opcoes = {
        method: metodo,
        headers: {
            ...(dados ? {
                "Content-type": formulario
                    ? "application/x-www-form-urlencoded"
                    : "application/json"
            } : {}),
            ...(token ? {Authorization: `Bearer ${token}`} : {})
        }, 
        ...(dados ? formulario ? {body: new URLSearchParams(dados)} : {body: JSON.stringify(dados)} : {}),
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

    if (!resposta.ok) {
        const mensagem = typeof dadosResposta?.detail === "string" && dadosResposta.detail.trim()
            ? dadosResposta.detail
            : "Não foi possível concluir a operação."

        throw new Error(mensagem)
    }

    if (texto && dadosResposta === null) {
        throw new Error("O servidor retornou uma resposta inválida.")
    }

    return dadosResposta
}
    