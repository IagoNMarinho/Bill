import {BrowserRouter, Routes, Route} from 'react-router-dom'
import { Login } from '../paginas/Login'
import { LandingPage } from '../paginas/LandingPage'

/*
Contexto
    Agrupamento de Rotas
        Rota Raiz, primeira rota, precisa ter '/'
        Demais rotas
*/


export function Rotas(){
    return(
        <BrowserRouter>
            <Routes> 
                <Route path='/' element={ <LandingPage />}/> 
                <Route path='Login' element={ <Login />}/>
            </Routes>
        </BrowserRouter>
    )
}