import estilos from './Secao2.module.css'
import { FaShoppingBag } from "react-icons/fa";

export function Secao2(){
    return(
        <main id='secao2' className={estilos.content}>
            <div className={estilos.produtos}>
                <div className={estilos.livroIMG}>
                    <img src="../src/img/livroBill.png" alt="" />
                    <h1 className={estilos.tituloLivro}>Livro do Bill</h1>
                    <p className={estilos.detalhes}>
                        O demônio que aterrorizou Gravity Falls voltou do além para finalmente 
                        contar seu lado da história em um novo livro escrito por ninguém menos 
                        do que o próprio Bill Cipher.
                    </p>
                    <p className={estilos.detalhes}>
                        Aqui, ele revela sua origem, seus efeitos sinistros sobre a história 
                        humana, os segredos mais constrangedores da família Pines e um guia com o
                        passo a passo de como conquistar o mundo. Esta obra caótica e 
                        lindamente ilustrada contém enigmas atordoantes, cifras imbatíveis, 
                        páginas perdidas do Diário, maneiras para enganar a morte, além do 
                        sentido da vida e um capítulo inteiro sobre Canudinhos Malucos.
                    </p>
                    <p className={estilos.detalhes}>
                        E o mais importante: este livro é amaldiçoado.
                    </p>
                    <p className={estilos.detalhes}>
                        Muitos acreditam que este livro é perigoso demais para cair em mãos 
                        humanas. Mas, se não resistir, tenha cuidado. Caso faça um acordo com 
                        Bill, esse acordo não poderá ser desfeito com facilidade...
                    </p>
                    <p className={estilos.aviso}>
                        Leia por sua própria conta e risco!
                    </p>
                    <p className={estilos.aviso}>
                        IMPORTANTE: NÃO RECOMENDADO PARA MENORES DE 18 ANOS.
                    </p>
                    
                    <button className={estilos.compre}>
                        <a href="https://www.amazon.com.br/s?k=livro+o+livro+do+bill&adgrpid=162828676241&hvadid=691928448224&hvdev=c&hvlocphy=1001737&hvnetw=g&hvqmt=e&hvrand=14308339774095221010&hvtargid=kwd-2436782333210&hydadcr=29773_14809969&mcid=f815043b6c8b371c9405db04768b2ad4&tag=hydrbrgk-20&ref=pd_sl_99rpwk9935_e">
                            <FaShoppingBag />
                            Compre agora!
                        </a>
                    </button>

                </div>
                <div className={estilos.livroIMG}>
                    <img src="src\img\livroBillCipher.png" alt="Livro Bill Cipher" />
                    <p className={estilos.tituloLivro}>O Livro do Bill Cypher</p>
                    <p className={estilos.detalhes}>
                        No interior, Bill lança luz sobre suas origens bizarras, seus efeitos sinistros sobre a história humana, os segredos mais embaraçosos da família Pines e a chave para derrubar o mundo (colocado em um guia passo a passo). Este tomo caótico e lindamente ilustrado contém enigmas desconcertantes, cifras inquebráveis,Lost Journal 3páginas, maneiras de enganar a morte, o significado da vida e um capítulo inteiro sobre Palhas Silly. Mas o mais importante,O Livro de Billé profundamente, profundamente amaldiçoado.
                    </p>
                    <p className={estilos.tituloLivro}>Livro que Brilha no Escuro!</p>

                    <button className={estilos.compre}>
                        <a href="https://www.amazon.com.br/livro-Bill-Vers%C3%A3o-estendida-ebook/dp/B0DPNGG19V/ref=sr_1_2?adgrpid=162828676241&dib=eyJ2IjoiMSJ9.6CrjsKbDG1QDzl8js03BW8fDtjf_M4TkTF-1u4F9IwPhNK056XBrTAuZs2x6kE1dUGH4tv57nSKQAR-eM4vopp8F3-qVvY9akNUhsLOcSwU.QQyT-bBdNREOkHHWrpdpHTOUTND7h7UWwdOi1fTmFlY&dib_tag=se&hvadid=691928448224&hvdev=c&hvlocphy=1001737&hvnetw=g&hvqmt=e&hvrand=14308339774095221010&hvtargid=kwd-2436782333210&hydadcr=29773_14809969&keywords=livro+o+livro+do+bill&mcid=f815043b6c8b371c9405db04768b2ad4&qid=1758837653&sr=8-2">
                            <FaShoppingBag />
                            Compre agora!
                        </a>
                    </button>

                </div>
            </div>
        </main>
    )
}