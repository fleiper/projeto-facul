import { useState, useEffect } from 'react';
import './CheckInForm.css'; // Usando o arquivo CSS padrão importado diretamente

export default function CheckInForm({ temaAtivo }) {
    // Sincroniza o termo com a nomenclatura esperada pelo CSS (tenis, ballet, natacao)
    const currentSport = temaAtivo; 

    const [date, setDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [local, setLocal] = useState('');
    const [anoAtivo, setAnoAtivo] = useState(2026);
    const [error, setError] = useState('');
    const [checkins, setCheckins] = useState(() => {
        const checkinSaved = localStorage.getItem('checkins');
        return checkinSaved ? JSON.parse(checkinSaved) : [];
    });

    // Atualizar localStorage ----------
    useEffect(() => {
        localStorage.setItem('checkins', JSON.stringify(checkins));
    }, [checkins]);

    // Função confirmação do check-in ----------
    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!date || !startTime || !endTime || !local) {
            setError('Por favor, preencha todos os campos obrigatórios');
            return;
        }
        if(local.trim().length < 3){
            setError('O local do treino deve ter no mínimo 3 caracteres')
            return;
        }

        // Validação que impede checkin de datas futuras
        const selectedDate = new Date(date + 'T00:00:00');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate > today) {
            setError('Você não pode registrar treinos em datas futuras!');
            return;
        }

        // Validação de Horário: Fim não pode ser antes ou igual ao Início
        const [startHours, startMinutes] = startTime.split(':').map(Number);
        const [endHours, endMinutes] = endTime.split(':').map(Number);
        const startMinutesSum = startHours * 60 + startMinutes;
        const endMinutesSum = endHours * 60 + endMinutes;
        if (endMinutesSum <= startMinutesSum) {
            setError('O horário de término do treino deve ser posterior ao horário de início!');
            return;
        }

        // Se passar em todas as validações, cria o objeto completo do treino
        const newWorkout = {
            id: Date.now(),
            date: date,
            startTime: startTime,
            endTime: endTime,
            local: local,
            studyTime: ((endMinutesSum - startMinutesSum) / 60).toFixed(2),
            sport: currentSport
        };
        
        setCheckins((prev) => [newWorkout, ...prev]);
        setDate('');
        setStartTime('');
        setEndTime('');
    };

    // Lógica para o mapa de calor ----------
    const generateAnualCalendar = () => {
        const heatmapDays = [];
        const firstDay = new Date('2026-01-01T00:00:00');
        const firstWeekday = firstDay.getDay();

        // Dias anteriores para alinhar o começo da semana
        for (let i = 0; i < firstWeekday; i++) {
            heatmapDays.push({ id: `vazio-ini-${i}`, oculto: true });
        }

        while (firstDay.getFullYear() === 2026) {
            const year = firstDay.getFullYear();
            const month = String(firstDay.getMonth() + 1).padStart(2, '0');
            const day = String(firstDay.getDate()).padStart(2, '0');
            const fullDate = `${year}-${month}-${day}`;

            heatmapDays.push({
                id: fullDate,
                fullDate,
                oculto: false
            });
            firstDay.setDate(firstDay.getDate() + 1);
        }

        while (heatmapDays.length % 7 !== 0) {
            heatmapDays.push({ id: `vazio-fim-${heatmapDays.length}`, oculto: true });
        }

        return heatmapDays;
    };
    
    const heatmapCells = generateAnualCalendar();

    const groupStudyTimePerDay = () => {
        const heatmap = {};
        checkins.forEach(w => {
            if (heatmap[w.date]) {
                heatmap[w.date] += parseFloat(w.studyTime);
            } else {
                heatmap[w.date] = parseFloat(w.studyTime);
            }
        });
        return heatmap;
    };
    
    const studyTimePerDay = groupStudyTimePerDay();

    return (
        <div className="tracker-container">
            {/* Formulario de Checkin */}
            <div className="form-section">
                <h3>Check-in de Treino</h3>
                <form onSubmit={handleSubmit} className="workout-form">
                    <div className="input-group">
                        <label htmlFor="sport">Modalidade:</label>
                        <input type="text" id="sport" readOnly value={currentSport.toUpperCase()} />
                    </div>
                    <div className="input-group">
                        <label htmlFor="workout-date">Data do Treino*</label>
                        <input type="date" id="workout-date" value={date} onChange={(e) => setDate(e.target.value)} />
                    </div>
                    <div className="time-group">
                        <div className="input-group">
                            <label htmlFor="start-time">Hora Início*</label>
                            <input type="time" id="start-time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="end-time">Hora Fim*</label>
                            <input type="time" id="end-time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
                        </div>
                    </div>
                    <div className="input-group">
                        <label htmlFor="workout-local">Local do Treino* (Mín. 3 caracteres)</label>
                        <input 
                            type="text" 
                            id="workout-local" 
                            placeholder="Ex: Quadra Central, Piscina Coberta" 
                            value={local} 
                            onChange={(e) => setLocal(e.target.value)} 
                        />
                    </div>
                   
                    {error && <p className="error-message">{error}</p>}
                    <button type="submit" className="submit-btn">Confirmar Treino</button>
                </form>
            </div>

            {/* Mapa de calor */}
            <div className="heatmap-section">
                <h3>Painel de Consistência Anual (2026)</h3>
                <div className="heatmap-wrapper-layout">
                    {/* Legenda Lateral dos Dias da Semana */}
                    <div className="days-labels">
                        <span>DOM</span>
                        <span>SEG</span>
                        <span>TER</span>
                        <span>QUA</span>
                        <span>QUI</span>
                        <span>SEX</span>
                        <span>SÁB</span>
                    </div>

                    {/* Células do mapa de calor */}
                    <div className="heatmap-grid-annual">
                        {heatmapCells.map((cell) => {
                            if (cell.oculto) {
                                return <div key={cell.id} className="heatmap-cell cell-hidden" />;
                            }

                            const studyTime = studyTimePerDay[cell.fullDate] || 0;
                            let intensityClass = 'empty';
                            if (studyTime > 0 && studyTime <= 4) {
                                intensityClass = 'level-1';
                            } else if (studyTime > 4 && studyTime <= 8) {
                                intensityClass = 'level-2';
                            } else if (studyTime > 8) {
                                intensityClass = 'level-3';
                            }

                            const dataBr = cell.fullDate.split('-').reverse().join('/');
                            const tooltipText = studyTime
                                ? `${dataBr} - ${studyTime}h`
                                : `${dataBr}`;

                            return (
                                <div
                                    key={cell.id}
                                    className={`heatmap-cell ${intensityClass}`}
                                    data-sport={currentSport}
                                    title={tooltipText}
                                />
                            );
                        })}
                    </div>
                </div>

                {/* Legenda Dinâmica baseada no esporte ativo */}
                <div className="heatmap-legend" data-sport={currentSport}>
                    <span>Intensidade:</span>
                    <span className="legend-item empty">0h</span>
                    <span className="legend-item level-1">Até 4h</span>
                    <span className="legend-item level-2">4h a 8h</span>
                    <span className="legend-item level-3">Mais de 8h</span>
                </div>
            </div>
        </div>
    );
}