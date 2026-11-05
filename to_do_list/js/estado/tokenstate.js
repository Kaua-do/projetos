const CHAVE_TOKEN = 'tokenAcesso'

function definirToken(token) {
    localStorage.setItem(CHAVE_TOKEN, token)
}

function obterToken() {
    return localStorage.getItem(CHAVE_TOKEN)
}

function removerToken() {
    localStorage.removeItem(CHAVE_TOKEN)
}

export { definirToken, obterToken, removerToken }