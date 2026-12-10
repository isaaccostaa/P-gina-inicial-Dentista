import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

function desenhar() {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

// Espera as fontes do topo (já pré-carregadas no index.html) antes do primeiro desenho:
// assim o título não nasce com a fonte reserva e "pula" quando a fonte certa chega.
// Limite de 1 s para a página nunca ficar esperando uma fonte lenta.
const fontes = document.fonts
  ? Promise.all([
      document.fonts.load('600 44px "Cormorant Garamond"'),
      document.fonts.load('italic 500 44px "Cormorant Garamond"'),
      document.fonts.load('400 14px "Inter"'),
    ])
  : Promise.resolve()
Promise.race([fontes, new Promise((ok) => setTimeout(ok, 1000))])
  .catch(() => {})
  .then(desenhar)
