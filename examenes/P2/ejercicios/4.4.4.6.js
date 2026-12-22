import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad condicional en prueba médica",
    tipo: 1,
    puntos: 17,
    traza: "2017NOVStudiesSL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Una empresa realiza un experimento para evaluar la eficiencia de un líquido que se utiliza para detectar la alergia a los frutos secos.
      </p>
      <p>
        En el experimento participan $60$ personas y, de ellas, $26$ son alérgicas a los frutos secos. De entre todos los participantes se escoge una persona al azar.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Halle</strong> la probabilidad de que esta persona <strong>no</strong> sea alérgica a los frutos secos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>
        De entre todos los participantes se escoge una segunda persona al azar.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Halle</strong> la probabilidad de que las dos personas escogidas <strong>no</strong> sean alérgicas a los frutos secos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>
        Cuando se añade el líquido evaluado a una muestra de sangre de una persona, se supone que la muestra se vuelve de color azul si la persona es alérgica a los frutos secos o que se vuelve de color rojo si la persona no es alérgica a los frutos secos.
      </p>
      <p>
        La empresa afirma que la probabilidad de que el resultado del análisis sea correcto es del $98\\%$ para las personas que sí que son alérgicas a los frutos secos y del $95\\%$ para las personas que no son alérgicas a los frutos secos.
      </p>
      <p>
        Se sabe que $6$ de cada $1000$ adultos son alérgicos a los frutos secos.
      </p>
      <p>
        Todos estos datos se pueden representar en un diagrama de árbol.
      </p>

      <div class="diagrama-centro">
        <svg width="420" height="230" viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" font-size="13">
          <!-- Primera ramificación -->
          <line x1="30" y1="115" x2="120" y2="68" stroke="#111" stroke-width="1.3"/>
          <line x1="30" y1="115" x2="120" y2="162" stroke="#111" stroke-width="1.3"/>
          <text x="52" y="84" font-family="Georgia, serif">0.006</text>
          <line x1="54" y1="152" x2="88" y2="152" stroke="#111" stroke-width="1.1"/>

          <!-- Etiquetas intermedias -->
          <text x="128" y="56">alérgicos</text>
          <text x="128" y="72">a los frutos</text>
          <text x="128" y="88">secos</text>

          <text x="128" y="150">no alérgicos</text>
          <text x="128" y="166">a los frutos</text>
          <text x="128" y="182">secos</text>

          <!-- Segunda ramificación superior -->
          <line x1="215" y1="68" x2="310" y2="28" stroke="#111" stroke-width="1.3"/>
          <line x1="215" y1="68" x2="310" y2="102" stroke="#111" stroke-width="1.3"/>
          <text x="244" y="38" font-family="Georgia, serif">0.98</text>
          <line x1="238" y1="100" x2="272" y2="100" stroke="#111" stroke-width="1.1"/>
          <text x="318" y="32">azul</text>
          <text x="318" y="106">rojo</text>

          <!-- Segunda ramificación inferior -->
          <line x1="215" y1="162" x2="310" y2="128" stroke="#111" stroke-width="1.3"/>
          <line x1="215" y1="162" x2="310" y2="202" stroke="#111" stroke-width="1.3"/>
          <line x1="238" y1="138" x2="272" y2="138" stroke="#111" stroke-width="1.1"/>
          <line x1="238" y1="200" x2="272" y2="200" stroke="#111" stroke-width="1.1"/>
          <text x="318" y="132">azul</text>
          <text x="318" y="206">rojo</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Copie</strong> y complete el diagrama de árbol.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        Un adulto, que no formaba parte del grupo original de $60$ participantes, es elegido al azar y se hace la prueba con este líquido.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp; <strong>Halle</strong> la probabilidad de que este adulto sea alérgico a los frutos secos y el líquido se vuelva de color azul.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) &nbsp; <strong>Halle</strong> la probabilidad de que el líquido se vuelva de color azul.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) &nbsp; <strong>Halle</strong> la probabilidad de que el adulto que se ha hecho la prueba sea alérgico a los frutos secos, sabiendo que el líquido se ha vuelto de color azul.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        El líquido se prueba en una oficina para identificar empleados que podrían ser alérgicos a los frutos secos. El líquido se ha vuelto azul en <strong>$38$ empleados</strong>.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) &nbsp; <strong>Estime</strong> cuántos empleados, de estos $38$, son alérgicos a los frutos secos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            Consultar markscheme oficial.
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
