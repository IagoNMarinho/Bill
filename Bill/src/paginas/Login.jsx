import { useState } from 'react'
import estilos from './Login.module.css'
import { ModalMensagem } from '../componentes/ModalMensagem'
import {Link} from 'react-router-dom'
import { TiUser } from "react-icons/ti"
import { CiLock } from "react-icons/ci";

export function Login(){

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    const [modalMensagemVisivel,setModalMensagemVisivel] = useState(false)
    const [modalMensagemTitulo,setModalMensagemTitulo] = useState('Autenticação')
    const [modalMensagemTexto,setModalMensagemTexto] = useState('')

    const autenticarUsuario = (event) => {

        console.log(`Email: ${email} e Senha: ${senha}`)
        setModalMensagemTexto(`Email: ${email} e Senha: ${senha}`)
        exibirModal()
        
        event.preventDefault()
    }

    const exibirModal = () => {
        setModalMensagemVisivel(true)
    }

    const ocultarModal = () => {
        setModalMensagemVisivel(false)
    }

    return(
        <div className={estilos.conteiner}>

        <div className={estilos.colunaImagem}>
            <img 
            src="src\img\billlouco.gif" 
            alt="Ilustração de login" 
            className={estilos.imagem}
            />
        </div>

            <div className={estilos.espaco}>
                <form
                    onSubmit={autenticarUsuario}
                >
                    <h1>Login</h1>
                    <div className={estilos.inputbox}>
                        <input 
                            type="text" 
                            placeholder='Email'
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />
                        <TiUser className={estilos.icone} />
                    </div>
                    <div className={estilos.inputbox}>
                        <input type="password" 
                        placeholder='Senha'
                        value={senha}
                        onChange={(event) => setSenha(event.target.value)}
                    />
                        <CiLock className={estilos.icone}/>
                    </div>

                    <button type='submit'>Login</button>

                </form>

            </div>

                    <ModalMensagem 
                        exibir={modalMensagemVisivel} 
                        ocultar={() => ocultarModal()}
                        texto={modalMensagemTexto}
                        titulo={modalMensagemTitulo}
                    />

                    <Link 
                        className={estilos.link}
                        to={'/'}>Voltar
                    </Link>
        </div>


        /*<div className={estilos.conteiner}>
            <div className={estilos.conteiner2}>

                <img 
                    className={estilos.logo}
                    src='https://plus.unsplash.com/premium_photo-1736713047468-d5a41cfe2116?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                />


                <div className={estilos.conteiner3}>

                    <h1 className={estilos.titulo}>Bill</h1>

                    <form 
                        className={estilos.formulario}
                        onSubmit={autenticarUsuario}
                    >

                        <input 
                            className={estilos.campo}
                            placeholder='E-mail'
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />

                        <input 
                            className={estilos.campo}
                            placeholder='Senha'
                            value={senha}
                            onChange={(event) => setSenha(event.target.value)}
                        />

                        <button className={estilos.botao}>
                            Entrar
                        </button>

                    </form>


                    
                </div>

            </div>


        </div>*/
    )
}