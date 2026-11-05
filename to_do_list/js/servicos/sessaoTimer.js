import { obterToken } from "../estado/tokenstate.js"
import { encerrarSessao } from "./encerrarSessao.js"

let temporizadorAviso = null
let temporizadorExpiracao = null

function obterDataExpiracao(token) {
    try {
        const partePayload = token.split(".")[1]

        if (!partePayload) return null

        const payloadBase64 = partePayload
            .replace(/-/g, "+")
            .replace(/_/g, "/")

        const payload = JSON.parse(atob(payloadBase64))

        if (typeof payload.exp !== "number") return null

        return payload.exp * 1000
    } catch {
        return null
    }
}

function mostrarAvisoExpiracao() {
    let aviso = document.getElementById("avisoSessao")

    aviso.classList.remove('oculto')
}

function iniciarControleSessao() {
    clearTimeout(temporizadorAviso)
    clearTimeout(temporizadorExpiracao)

    const token = obterToken()

    if (!token) return

    const dataExpiracao = obterDataExpiracao(token)

    if (!dataExpiracao) {
        encerrarSessao()
        return
    }

    const tempoRestante = dataExpiracao - Date.now()
    const cincoMinutos = 5 * 60 * 1000

    if (tempoRestante <= 0) {
        encerrarSessao()
        return
    }

    if (tempoRestante <= cincoMinutos) {
        mostrarAvisoExpiracao()
    } else {
        temporizadorAviso = setTimeout(
            mostrarAvisoExpiracao,
            tempoRestante - cincoMinutos
        )
    }

    temporizadorExpiracao = setTimeout(
        encerrarSessao,
        tempoRestante
    )
}

function cancelarControleSessao() {
    clearTimeout(temporizadorAviso)
    clearTimeout(temporizadorExpiracao)
}

export { iniciarControleSessao, cancelarControleSessao }