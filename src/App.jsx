import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import PhoneFrame from './components/PhoneFrame'
import Dashboard from './pages/Dashboard'
import Calendario from './pages/Calendario'
import Diario from './pages/Diario'
import Talhoes from './pages/Talhoes'
import Legumes from './pages/Legumes'
import { TalhoesProvider } from './context/TalhoesContext'
import { OperacoesProvider } from './context/OperacoesContext'
import { LegumesProvider } from './context/LegumesContext'

export default function App() {
  return (
    <BrowserRouter>
      <LegumesProvider>
        <TalhoesProvider>
          <OperacoesProvider>
            <PhoneFrame>
              <div style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/calendario" element={<Calendario />} />
                  <Route path="/diario" element={<Diario />} />
                  <Route path="/talhoes" element={<Talhoes />} />
                  <Route path="/legumes" element={<Legumes />} />
                </Routes>
              </div>
              <NavBar />
            </PhoneFrame>
          </OperacoesProvider>
        </TalhoesProvider>
      </LegumesProvider>
    </BrowserRouter>
  )
}
