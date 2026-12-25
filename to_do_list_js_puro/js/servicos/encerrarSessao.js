import { removerToken } from "../estado/tokenstate.js"
import { definirUsuarioAtual } from "../estado/usuarioState.js"

function encerrarSessao() {
    removerToken()
    definirUsuarioAtual(null)

    sessionStorage.setItem("sessaoExpirada", "true")

    window.location.href = "./login.html"
}

export { encerrarSessao }