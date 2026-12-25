import { traduzirErro } from "../erros/tratamentoErro.js";
import { requisicaoApi } from "./http.js";

async function obterPerfilApi() {
    try {
        return await requisicaoApi('/usuarios/me')
    } catch (erro) {
        throw traduzirErro(erro, 'api')
    }
}

export {obterPerfilApi}

