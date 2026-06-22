import { useEffect } from "react";

export default function ConfigPanel({modo, setModo, tema, setTema}) {
    

    return (
    <div>
      Configuração
      <div>
        <label>Modo:</label>
        <select value={modo} onChange={(e) =>setModo(e.target.value)}>
            <option value="manual">
                Manual
            </option>
            <option value="automatico">
                Automatico
            </option>
            <option value="random">
                Random
            </option>
        </select>
      </div>
      <div>
        <label>Tema</label>
        <select value={tema} onChange={(e) => setTema(e.target.value)}>
            <option value="A">Tema A</option>
              <option value="B">Tema B</option>
                <option value="C">Tema C</option>
                  <option value="D">Tema D</option>
                    <option value="E">Tema E</option>
                      <option value="F">Tema F</option>
        </select>
      </div>
    </div>
  );
}