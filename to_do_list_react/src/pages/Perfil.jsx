import { useUsuario } from "../context/useUsuario";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export function Perfil() {
   const {usuario, setUsuario, Logout} = useUsuario() 
   
   return (
      <div id="perfil">
        <div className="conteudo">
            <span><i className="fa-solid fa-circle-user icon"></i></span>
            <div id="elementos">
                <div id="elementosperfil">
                    <span className="perfiltexto">{usuario.nome}</span>
                    <span className="msg">Seja bem vindo!</span>
                </div>
                <button id="logout"><i className="fa-solid fa-arrow-right-from-bracket"></i></button>
            </div>
        </div>
        <div className="div-mensagem-erro">
            <p id="avisoSessao" className="oculto"><i className="fa-regular fa-clock"></i> Sua sessão expirará em 5 minutos. Salve suas alterações e faça login novamente quando necessário.</p>
            <p id="msglogout" className="oculto erro"></p>
        </div>
    </div>
  )
}


