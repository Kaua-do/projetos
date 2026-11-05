
import { criarModeloErro, identificarErroDeRede } from "./erro.js"

function traduzirErro(erro, tipo) {
    if (erro.padronizado) {
        return erro
    }

    const erroDeRede = identificarErroDeRede(erro)

    if (erroDeRede) {
        return criarModeloErro('Erro de conexão', 'rede', 'falha_conexao')
    }

    switch (tipo) {

        case 'api':

            switch (erro.status) {

                case 400:
                    return criarModeloErro('Requisição inválida', 'api', 'requisicao_invalida')

                case 401:
                    return criarModeloErro('Não autenticado', 'api', 'nao_autenticado')

                case 403:
                    return criarModeloErro('Permissão', 'api', 'permissao')

                case 404:
                    return criarModeloErro('Recurso inexistente', 'api', 'recurso_inexistente')

                case 409:
                    return criarModeloErro('Conflito', 'api', 'conflito')

                case 422:
                    return criarModeloErro('Dados inválidos', 'api', 'dados_invalidos')

                case 500:
                    return criarModeloErro('Erro interno', 'api', 'erro_interno')

                default:
                    return criarModeloErro('Erro desconhecido', 'api', 'desconhecido')
            }

        case 'auth':

            switch (erro.status) {

                case 400:
                    return criarModeloErro('Email já cadastrado', 'auth', 'email_ja_cadastrado')

                case 401:
                    return criarModeloErro('Credenciais incorretas', 'auth', 'email_ou_senha_incorretos')

                case 422:
                    return criarModeloErro('Dados enviados inválidos', 'auth', 'dados_invalidos')

                default:
                    return criarModeloErro('Erro desconhecido', 'auth', 'desconhecido')
            }

        default:
            return criarModeloErro('Desconhecido', 'desconhecido', 'desconhecido')
    }
}

function tratarErro(erro) {

    console.error(erro)

    switch (erro.tipo) {

        case 'rede':
            return 'Não foi possível conectar ao servidor.'

        case 'api':

            switch (erro.codigo) {

                case 'permissao':
                    return 'Você não tem permissão para realizar esta operação.'

                case 'nao_autenticado':
                    return 'Sua sessão expirou. Faça login novamente.'

                case 'recurso_inexistente':
                    return 'O recurso solicitado não foi encontrado.'

                case 'conflito':
                    return 'Não foi possível concluir a operação devido a um conflito.'

                case 'requisicao_invalida':
                case 'dados_invalidos':
                    return 'Os dados enviados são inválidos.'

                case 'erro_interno':
                    return 'Ocorreu um erro interno no servidor.'

                default:
                    return 'Ocorreu um erro no servidor.'
            }

        case 'validacao':

            switch (erro.codigo) {

                case 'titulo_vazio':
                    return 'O título não pode estar vazio.'

                case 'limite_caracteres':
                    return 'Esse campo só pode ter até 20 caracteres.'

                case 'minimo_caracteres':
                    return 'Esse campo deve ter no mínimo 3 caracteres.'

                case 'limite_caracteres_texto':
                    return 'O texto só pode ter até 200 caracteres.'

                default:
                    return 'Dados inválidos.'
            }

        case 'auth':

            switch (erro.codigo) {

                case 'email_ou_senha_incorretos':
                    return 'Email ou senha incorretos.'

                case 'email_ja_cadastrado':
                    return 'Email já cadastrado.'

                case 'dados_invalidos':
                    return 'Email ou senha inválidos.'

                default:
                    return 'Ocorreu um erro de autenticação.'
            }

        default:
            return 'Erro desconhecido.'
    }
}

export { traduzirErro, tratarErro }
