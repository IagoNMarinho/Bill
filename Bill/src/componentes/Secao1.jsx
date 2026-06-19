import estilos from './Secao1.module.css'
import {Secao2} from './Secao2'

export function Secao1(){
    return(

        <main id='secao1' className={estilos.content}>
        <div className={estilos.text}>
          <h1>
            <span className={estilos.titulo1}>LIVRO DO BILL</span> <br />
            <span className={estilos.titulo2}>Versão Extendida com Brinde!</span>
          </h1>
          <p>
            Edição premium e limitada com conteúdo adicional! Venha desvendar o mundo caótico de Bill Cipher com muito caos e novos códigos.
          </p>

          <div className={estilos.botoes}>
            <button className={estilos.livros} formAction={<Secao2 />}>Veja a Saga Completa</button>
            <span className={estilos.desconto}>Consiga desconto de 50% OFF</span>
          </div>
        </div>

        <div className={estilos.imagem}>
          <div className={estilos.img}>
            <img
              src="https://media.printables.com/media/prints/fc070baf-2b6b-46b7-82df-6576df6adf89/images/9711978_f722bae5-747b-4b42-98e8-1f507c7b20bf_816d0d7f-68f0-4b45-9705-5013fa8fb5d6/thumbs/inside/1280x960/jpg/1703254872_youloveit_com_the_book_of_bill.webp"
              alt="Livro Bill"
            />
          </div>
          <div className={estilos.detalhe}>PROMOÇÃO!!</div>
        </div>
      </main>

    )
}