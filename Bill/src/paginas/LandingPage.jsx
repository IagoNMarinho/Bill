import estilos from './LandingPage.module.css'
import {Link} from 'react-router-dom'
import { IoTriangleSharp } from "react-icons/io5"
import {Secao1} from '../componentes/Secao1'
import {Secao2} from '../componentes/Secao2'
import {Secao3} from '../componentes/Secao3'

export function LandingPage(){
    return(
        <div className={estilos.container}>

            <div className={estilos.cabecalho}>
                <h1 className={estilos.titulo}>LandingPage: BIll Cypher</h1>
                <nav className={estilos.menu}>
                    <a href="#secao1">Bill</a>
                    <a href="#secao2">Saga</a>
                    <a href="#secao3">Produtos</a>
                </nav>
            </div>
            
            <Secao1 id='#secao1'/>
            
            <Secao2 id='secao2'/>

            <Secao3 id='secao3'/>

        <Link
                className={estilos.link}
                to={'login'}>
                Login
        </Link>
        
            <div className={estilos.footer}>
                <div className={estilos.footercontainer}>
                    <div className={estilos.icone}>
                        <IoTriangleSharp />
                        <p>Livro Bill</p>
                    </div>
                    <div className={estilos.texto}>
                        <p>Livro Bill 2024 © Todos os direitos reservados.</p>
                        <p>Feito por Iago Marinho & Arthur Soares</p>
                        <p>Desenvolvido com a tecnologia React Vite+</p>
                    </div>
                </div>
            </div>

        </div>
        
    )
}