import './App.css'
import ListaTarefas from './pages/ListaTarefas' 
import { Perfil } from './pages/Perfil'
import { UsuarioProvider } from './context/UsuarioProvider'
import { TarefasProvider } from './context/TarefasProvider'
import { Routes, Route } from 'react-router-dom'
import {Inicio} from './pages/Inicio'
import { Painel } from './pages/Painel'
import PaginaNaoEncontrada from './pages/paginaNaoEncontrada'
import { Navigate } from 'react-router-dom'
import { RotaProtegida } from './routes/Rotaprotegida'
import { PaginaLogin } from './pages/Login'
import { RotaPublica} from './routes/RotaPublica'

function App() {
    return (
        <UsuarioProvider>
            <TarefasProvider>

                <Routes>
                    <Route path="/" element={<Navigate to="/painel" replace />} />

                    <Route element={<RotaPublica />}>
                        <Route path="/login" element={<PaginaLogin />} />
                    </Route>

                    <Route element={<RotaProtegida />}>
                        <Route path="/painel" element={<Painel />}>
                            <Route index element={<Inicio />} />
                            <Route path="tarefas" element={<ListaTarefas />} />
                            <Route path="*" element={<PaginaNaoEncontrada />} />
                        </Route>
                    </Route>

                    <Route path="*" element={<PaginaNaoEncontrada />} />
                </Routes>
            </TarefasProvider>
        </UsuarioProvider>
    )
}

export default App
