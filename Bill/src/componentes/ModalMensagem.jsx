import estilos from './ModalMensagem.module.css'

export function ModalMensagem({exibir, ocultar, titulo, texto}){
    
    if(exibir){

        return(
            <div className={estilos.conteiner}>
                
                    <h1 className={estilos.titulo}>{titulo}</h1>

                    <div className={estilos.conteinerMensagem}>
                        <p>{texto}</p>
                    </div>

                    <button 
                        className={estilos.botao}
                        onClick={ocultar}
                    >Fechar</button>

            </div>
        )

    }

}