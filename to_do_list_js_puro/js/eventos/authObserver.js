import { verificarSessionApi } from "../api/authApi.js"

async function verificarUsuarioAutenticado() {
    const estaNaPaginaLogin = window.location.pathname.endsWith('login.html')

    if (!estaNaPaginaLogin) {
        return
    }

    try {
        const session = await verificarSessionApi()

        if (session) {
            window.location.href = './perfil.html'
        }
    } catch (erro) {
        console.error('Erro ao verificar autenticação:', erro)
    }
}

verificarUsuarioAutenticado()