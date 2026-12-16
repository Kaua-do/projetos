import { useUsuario } from "../context/useUsuario";

export function Perfil() {
   const {usuario, avisoExpiracao, Logout} = useUsuario() 
   
   return (
      <div id="perfil">
        <div className="conteudo">
            <span><i className="fa-solid fa-circle-user icon"></i></span>
            <div id="elementos">
                <div id="elementosperfil">
                    <span className="perfiltexto">{usuario.nome}</span>
                    <span className="msg">Seja bem vindo!</span>
                </div>
                <button id="logout" onClick={Logout}>Sair</button>
            </div>
        </div>
    
        <div className="div-mensagem-erro">
            {avisoExpiracao && (
                <p className="avisoSessao">Sua sessão está prestes a expirar. Salve seu trabalho e faça login novamente.</p>
            )}
            <p id="msglogout" className="erro"></p>
        </div>
    </div>
  )
}


