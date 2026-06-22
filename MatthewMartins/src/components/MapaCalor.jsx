import { useState, useEffect } from 'react';
import styles from './MapaCalor.module.css';

export default function MapaCalor() {
  const [treinos, setTreinos] = useState([]);

  // Função para carregar os treinos salvos no LocalStorage
  const carregarTreinos = () => {
    const salvos = JSON.parse(localStorage.getItem('treinos_academia')) || [];
    setTreinos(salvos);
  };

  useEffect(() => {
    carregarTreinos();

    // Ouve o evento customizado que criamos no formulário para atualizar em tempo real
    window.addEventListener('storageUpdate', carregarTreinos);
    
    return () => {
      window.removeEventListener('storageUpdate', carregarTreinos);
    };
  }, []);

  // Gera os últimos 90 dias para montar a nossa grade
  const gerarDias = () => {
    const listaDias = [];
    const hoje = new Date();

    for (let i = 364; i >= 0; i--) {
      const dataAlvo = new Date();
      dataAlvo.setDate(hoje.getDate() - i);
      
      // Formata a data para "YYYY-MM-DD" local para bater com o formato do input date
      const ano = dataAlvo.getFullYear();
      const mes = String(dataAlvo.getMonth() + 1).padStart(2, '0');
      const dia = String(dataAlvo.getDate()).padStart(2, '0');
      const dataFormatada = `${ano}-${mes}-${dia}`;

      // Filtra quantos treinos foram feitos neste dia específico
      const treinosDoDia = treinos.filter(t => t.data === dataFormatada);
      
      // Soma a duração total em minutos praticada no dia
      const minutosTotais = treinosDoDia.reduce((soma, t) => soma + Number(t.duracao), 0);

      listaDias.push({
        data: dataFormatada,
        quantidade: treinosDoDia.length,
        minutos: minutosTotais
      });
    }
    return listaDias;
  };

  const diasDoMapa = gerarDias();

  // Define a intensidade da cor do quadradinho baseado nos minutos treinados
  const obterNivelIntensidade = (minutos) => {
    if (minutos === 0) return styles.nivel0;
    if (minutos <= 30) return styles.nivel1;
    if (minutos <= 60) return styles.nivel2;
    if (minutos <= 120) return styles.nivel3;
    return styles.nivel4;
  };

  return (
    <section className={styles.mapaSection}>
      <h2 className={styles.tituloSecao}>Mapa de Consistência de Treinos</h2>
      <p className={styles.subtitulo}>Sua frequência nos últimos 90 dias (baseado no tempo de treino)</p>

      <div className={styles.containerMapa}>
        <div className={styles.grade}>
          {diasDoMapa.map((dia, idx) => (
            <div
              key={idx}
              className={`${styles.quadradinho} ${obterNivelIntensidade(dia.minutos)}`}
              title={`${dia.data}: ${dia.quantidade} treino(s) (${dia.minutos} min)`}
            />
          ))}
        </div>
      </div>

      {/* Legenda do Mapa */}
      <div className={styles.legenda}>
        <span>Menos</span>
        <div className={`${styles.quadradinho} ${styles.nivel0}`}></div>
        <div className={`${styles.quadradinho} ${styles.nivel1}`}></div>
        <div className={`${styles.quadradinho} ${styles.nivel2}`}></div>
        <div className={`${styles.quadradinho} ${styles.nivel3}`}></div>
        <div className={`${styles.quadradinho} ${styles.nivel4}`}></div>
        <span>Mais</span>
      </div>
    </section>
  );
}