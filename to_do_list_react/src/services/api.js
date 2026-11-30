const API_URL = "http://127.0.0.1:8000"

export async function requisicaoAPI(requisicao) {
    const {endpoint, metodo, dados, token, formulario=false} = requisicao

    const url = `${API_URL}${endpoint}`

    const opcoes = {
        method: metodo,
        headers: {
           "Content-type": formulario ? "application/x-www-form-urlencoded" : "application/json",
           ...(token ? {Authorization: `Bearer ${token}`} : {})
        }, 
        ...(dados ? formulario ? {body: new URLSearchParams(dados)} : {body: JSON.stringify(dados)} : {})
    }

    const resposta = await fetch(url, opcoes)

    if (!resposta.ok) {
        const erro = await resposta.json()
        throw new Error(erro.detail)
    }

    return resposta.json()
}

export async function buscarUsuario(id) {
    try {
       const resposta = await fetch(`${API_URL}/users/${id}`)
       
       if (!resposta.ok) {
            throw new Error("Erro ao buscar usuário")
       }

       const dados = await resposta.json()

       return dados
    } catch (erro) {
        console.log(erro)
        throw erro
    }
    
}