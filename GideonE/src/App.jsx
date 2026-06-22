import { useState, useEffect } from "react";

import Slideshow from './components/Slideshow';
import ConfigPanel from './components/ConfigPanel'
  import './App.css';
function App(){
    // o sistema começa sem nenhuma foto salva, no modo manual e exibição A
  const [fotosLista, setFotosLista] = useState([]);
  const [fotoAtual, setFotoAtual] = useState(0);
  const [modo, setModo] = useState('manual');
  const [tema, setTema] = useState('A');


useEffect(()=>{

  if(fotosLista.length === 0) return;

  let interval;
      // se o modo for automatico, use a variavel interval para passar somar +1 a cada 3 segundos (3000) para avançar até a proxima foto
  if (modo === "automatico") {
    interval = setInterval(() => {
      setFotoAtual(anterior =>
        anterior === fotosLista.length - 1 ? 0 : anterior + 1
      );
    }, 3000);
  }
  //se o modo for aleatorio, a cada três segundos uma funço matematica irá sortear um numero e multiplicar com a fotoLista (math radom é de 0 a 0.99)
  if(modo === "random"){
    interval = setInterval(() => {
      setFotoAtual(
        Math.floor(Math.random() * fotosLista.length) 
      );
    }, 3000);
  }
  // para o modo random não rodar em simultaneo com o automatico por exemplo
  return() =>clearInterval(interval);
},[modo, fotosLista.length]);

// adiciona um atributo data-tema no body
// exemplo: <body data-tema="A">
// permitindo que o CSS identifique o tema atual
useEffect(() =>{
  document.body.dataset.tema = tema;
},[tema]);

useEffect(()=>{
        const usandoTeclado = (e) => {
          
            if(modo !== 'manual') return;
            if(fotosLista.length === 0) return;

             // quando você aperta com a seta, está sendo somando +1 o numero de fotoLista (logicamente passando para a proxima), que está sendo exibido em slideshow
            if(e.key === 'ArrowRight'){
                setFotoAtual(anterior =>
                    anterior === fotosLista.length -1 ? 0 : anterior+1
                );
            }

            // quando você aperta com a seta, está sendo somando +1 o numero de fotoLista (logicamente voltando para a imagem anterior), que está sendo exibido em slideshow
            if(e.key === 'ArrowLeft'){
                setFotoAtual(anterior => anterior === 0 ? fotosLista.length -1 :anterior -1)
            }
        }
        window.addEventListener('keydown', usandoTeclado);

        return() =>
            window.removeEventListener('keydown', usandoTeclado);
    }, [modo, fotosLista.length]);
 

  
//arquivos = e.target.files
//o que é e.target.files:
//quando o usuário selecionar arquivos, o navegador cria um objeto com esse nome. Uma FileList (varios arquivos e cada um possui suas informações)
//eu podia ter escolhido um nome pra isso? NUNCA, API padrão do navegador
  const pegarFotos = (arquivos) => {
    //guardando dentro da variavel imagem os dados: ID, nome e url, de cada arquivo dentro de arquivos 
    // (parametro "arquivos" com os dados de toda array de fotos). 
    // a transformação de cada item da array é feito pelo MAP
    //images é uma conversão.Você está transformando: FileListem Array de objetos. Ainda não houve atualização de estado.atualização das informações ( Para cada arquivo recebido, cria um objeto)
    const images = Array.from(arquivos).map((arquivo) =>({
      // gera identificador unico
      id: crypto.randomUUID(),
      name: arquivo.name,
      url: URL.createObjectURL(arquivo), //e gera uma URL temporária. para o navegador conseguir acessar com img src{url}
    }));
    setFotosLista((anteriores) => [...anteriores, ...images]) //adiciona novos valores na array
  }
  return (
    <div className="app">
      <h1>Slideshow das Fotos</h1>
      <div className="lado">
      {/* input recebe as imagens, seja por que o usuário clicou em um botão com imagens padrões
      pelo drag e drop ou se ele selecionou dentro das pasta */}
      <input type="file" multiple accept="image/*" onChange={(e) => pegarFotos(e.target.files)} />
      <p>o modo atual é {modo}</p>
      <ConfigPanel modo={modo} setModo={setModo} tema={tema} setTema={setTema} />
      </div>
      <Slideshow tema={tema} fotosLista={fotosLista} fotoAtual={fotoAtual} />
    </div>
  );
}
export default App;