import estilos from './Secao3.module.css'
import { FaShoppingBag } from "react-icons/fa";

export function Secao3(){
    return(
        <main id='secao3' className={estilos.content}>
            <div className={estilos.container}>
                <div className={estilos.containerIMG}>
                    <img src="src\img\billfunkopop.png" alt="" />
                </div>
                <div className={estilos.containerText}>
                    <h1 className={estilos.produto}>Funko POP Bill Cipher #243</h1>
                    <p className={estilos.paragrafo}>
                        Seja bem vindo ao multiverso de colecionáveis do Gravity Falls!                 
                    </p>
                    <p className={estilos.paragrafo}>
                        - 7 dias de garantia!                 
                    </p>
                    <p className={estilos.paragrafo}>
                        - Produto 100% original e importado                   
                    </p>
                    <div className={estilos.alignbotao}>
                        <button className={estilos.compre}>
                            <a href="https://www.google.com/aclk?sa=L&ai=DChsSEwjVioyBmvWPAxUsaEgAHeMnAscYACICCAEQARoCY2U&ae=1&co=1&ase=2&gclid=Cj0KCQjw0NPGBhCDARIsAGAzpp05HCAw95FUo6wRFDw7gceDawFu2gUyi4yA58klDbLAuLiQheNtwFsaAkruEALw_wcB&cid=CAASowHkaE2FGz2-R5GZZed1vMSeoUkgmP6nwlioqcQQv5aGr4j_6OdHIodHyBmo5BJs8SdhfR72at8GyrNNv3enlePho96lRQEzMVUYHL_hnwhUSPIHAwh3d2-HnoqeDIWTz_sOXen-lg7GcClTkTwH3ybQvCh7Io6Wri3VU2MFuJesw6nx0rT5P2vj3OhAQVonOfU0yx2JbW34WWlnMYJP2fF3_oyz&cce=2&category=acrcp_v1_34&sig=AOD64_3k7shAkQMzHfxjH5Ktp3U3uQwctA&ctype=70&q=&nis=4&ved=2ahUKEwjZzYeBmvWPAxUaP7kGHUQmA5gQwg8oAHoECAwQCg&adurl=https://www.amazon.com.br/Funko-Pop-Animation-Gravity-Cipher/dp/B06WWGWG18/ref%3Dasc_df_B06WWGWG18%3Fmcid%3D7af33e567704379aa88bbb3a56882410%26tag%3Dgoogleshopp06-20%26linkCode%3Ddf0%26hvadid%3D709864435392%26hvpos%3D%26hvnetw%3Dg%26hvrand%3D13926885402934532692%26hvpone%3D%26hvptwo%3D%26hvqmt%3D%26hvdev%3Dm%26hvdvcmdl%3D%26hvlocint%3D%26hvlocphy%3D9100368%26hvtargid%3Dpla-332527469897%26psc%3D1%26language%3Dpt_BR%26gad_source%3D4">
                                <FaShoppingBag />
                                Compre agora!
                            </a>
                        </button>
                    </div>
                </div>
            </div>

            <div className={estilos.container}>
                <div className={estilos.containerIMG}>
                    <img src="src\img\billpelucia.png" alt="" />
                </div>
                <div className={estilos.containerText}>
                    <h1 className={estilos.produto}>Brinquedo de pelúcia Bill Cipher Bebê </h1>
                    <p className={estilos.paragrafo}>
                        - Venha se divertir com essa pelúcia extremamente fofa do destruidor de dimensões!                 
                    </p>
                    <div className={estilos.alignbotao}>
                        <button className={estilos.compre}>
                            <a href="https://www.mercadolivre.com.br/p/MLB2016012752?pdp_filters=item_id:MLB4162244285#origin=share&sid=share&wid=MLB4162244285&action=copy" >
                                <FaShoppingBag />
                                Compre agora!
                            </a>
                        </button>
                    </div>
                </div>
            </div>
            
            <div className={estilos.container}>
                <div className={estilos.containerIMG}>
                    <img src="src\img\billchaveiro.png" alt="" />
                </div>
                <div className={estilos.containerText}>
                    <h1 className={estilos.produto}>Chaveiro do Bill</h1>
                    <p className={estilos.paragrafo}>
                        - Material resistente
                    </p>
                    <p className={estilos.paragrafo}>
                        - Ideal para sua mochila, chaves e coleção!
                    </p>
                    <p className={estilos.paragrafo}>
                        Leve o mistério de Gravity Falls sempre com você!
                    </p>
                    <div className={estilos.alignbotao}>
                        <button className={estilos.compre}>
                            <a href="https://www.amazon.com.br/chaveiro-fantasia-pir%C3%A2mide-pingente-acess%C3%B3rios/dp/B08CNHFXCK" >
                                <FaShoppingBag />
                                Compre agora!
                            </a>
                        </button>
                    </div>
                </div>
            </div>

            <div className={estilos.container}>
                <div className={estilos.containerIMG}>
                    <img src="src\img\billred.png" alt="" />
                </div>
                <div className={estilos.containerText}>
                    <h1 className={estilos.produto}>Pelúcia Red Bill</h1>
                    <p className={estilos.paragrafo}>
                        - Tecido macio e aconchegante 
                    </p>
                    <p className={estilos.paragrafo}>
                        - Perfeito para abraçar seu pior pesadelo
                    </p>
                    <p className={estilos.paragrafo}>
                        Aventure-se com a lenda imprevisível de Gravity Falls, mas tome cuidado
                    </p>
                    <div className={estilos.alignbotao}>
                        <button className={estilos.compre}>
                            <a href="https://www.mercadolivre.com.br/p/MLB2000410016" >
                                <FaShoppingBag />
                                Compre agora!
                            </a>
                        </button>
                    </div>
                </div>
            </div>

        </main>
    )
}