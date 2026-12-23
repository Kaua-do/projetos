import { useUsuario } from "../context/useUsuario";
import estilos from "../styles/perfil.module.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCircleUser, faArrowRightFromBracket, faClock } from "@fortawesome/free-solid-svg-icons"

export function Perfil() {
   const {usuario, avisoExpiracao, Logout} = useUsuario() 
   
   return (
      <div id={estilos.perfil}>
        <div className={estilos.conteudo}>
            <span><i className="fa-solid fa-circle-user icon"></i></span>
            <div id={estilos.elementos}>

                <div id={estilos.elementosperfil}>
                    <FontAwesomeIcon icon={faCircleUser} className={estilos.iconperfil}/>
                    <div className={estilos.perfilelementos}>
                        <div>
                            <div className={estilos.perfiltextos}>
                                <span className={estilos.perfiltexto}>{usuario.nome}</span>
                                <span className={estilos.msg}>Seja bem vindo!</span>
                            </div>
                        </div>
                        <button id={estilos.logout} onClick={Logout}><FontAwesomeIcon icon={faArrowRightFromBracket} className={estilos.iconlogout} /></button>
                    </div>
                </div>

            </div>
        </div>
    
        <div>
            {avisoExpiracao && (
                <p className={estilos.avisoSessao}><FontAwesomeIcon icon={faClock} /> Sua sessão está prestes a expirar. Salve seu trabalho e faça login novamente.</p>
            )}
        </div>
    </div>
  )
}


