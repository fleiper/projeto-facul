import '../temas/temas.css';
export default function Slideshow({fotosLista, fotoAtual, tema}) {

    
    // se a quantidade de fotos for igual a zero
    if(fotosLista.length === 0){
     return <p>Sem fotos por enquanto!</p>
    }
    return (
        //retorna a imagem com base na url montada na app.jsx
    <div className={`slideshow tema-${tema}`}>
      <img key={fotosLista.id} src={fotosLista[fotoAtual].url} alt={fotosLista[fotoAtual].name} />
<p
  key={`caption-${fotosLista.id}`}
  className="caption"
>
  {fotosLista.name}
</p>    </div>
  );
}