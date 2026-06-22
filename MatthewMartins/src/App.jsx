import { useState } from 'react'
import './App.css'
import VisionBoard from './components/VisionBoard'; // Certifique-se de importar corretamente
import CheckInForm from './components/CheckInForms';
export default function App() {
  const [temaAtivo, setTemaAtivo] = useState('ballet');
  return (
    <div className={`app-container ${temaAtivo}`}>
      <header className="fundobtn">
        <h1 className='titulo-principal'>Academia de Talentos de Itapetininga</h1>

        <nav className="allbtn" aria-label='Seletor de Modalidades'>
          <button className="btn" onClick={() =>setTemaAtivo('ballet')} aria-pressed={temaAtivo === "ballet"}>Ballet</button>
          <button className="btn" onClick={() =>setTemaAtivo('tenis')} aria-pressed={temaAtivo === "tenis"}>Tenis</button>
          <button className="btn" onClick={() =>setTemaAtivo('natacao')} aria-pressed={temaAtivo === "natacao"}>Natação</button>
        </nav>
        
        </header>  
      <main>
        <VisionBoard temaAtivo={temaAtivo} />
        <CheckInForm temaAtivo={temaAtivo} />
      </main>
    </div>
  )
}


