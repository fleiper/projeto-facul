import { useState } from "react";
// CORREÇÃO 1: Faltou importar o objeto styles do arquivo CSS correspondente
import styles from "./VisionBoard.module.css"; 

export default function VisionBoard({ temaAtivo }) {
  const [imagens, setImagens] = useState([]);
  const [Arrasta, setArrasta] = useState(false);

  const Arrastando = (e) => {
    e.preventDefault();
    setArrasta(true);
  };
  
  const paraArrastando = () => {
    setArrasta(false);
  };

  const soltarImagens = (e) => {
    e.preventDefault();
    setArrasta(false);

    const arquivos = Array.from(e.dataTransfer.files);
    const imagensFiltradas = arquivos.filter((file) => file.type.startsWith("image/"));
    const novasUrls = imagensFiltradas.map((file) => URL.createObjectURL(file));

    setImagens((anterior) => [...anterior, ...novasUrls]);
  }; 

  return (
    <section className={styles.visionSection}>
      <h2 className={styles.tituloSecao}>Vision Board de Inspiração</h2>

      <div
        className={`${styles.dropZone} ${Arrasta ? styles.activeDrop : ""}`}
        onDragOver={Arrastando}
        onDragLeave={paraArrastando}
        onDrop={soltarImagens}
      >
        <p>Arraste e solte suas fotos de treino aqui!</p>
      </div>

      {/* CORREÇÃO 3: Renderização condicional limpa. 
          Se houver imagens, mostra a galeria. Se não, mostra o aviso. */}
      {imagens.length > 0 ? (
        <div className={`${styles.galeria} ${styles[temaAtivo]}`}>
          {imagens.map((url, index) => (
            <div key={index} className={styles.itemGaleria}>
              <img src={url} alt={`Inspiração ${index + 1}`} />
            </div>
          ))}
        </div>
      ) : (
        <p className={styles.avisoVazio}>Nenhuma imagem adicionada ainda.</p>
      )}
    </section>
  );
}