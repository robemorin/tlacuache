import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.4. Medidas de dispersión (rango, rango intercuartil, desviación estándar)",
    titulo: "Diagrama de caja, media y varianza de datos",
    tipo: 1,
    puntos: 16,
    traza: "2019MAYMSL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 16]</div>
      </div>
      <p><strong>${i}.</strong> 
        Un grupo de $10$ chicas registró el número de horas que dedicaron a ver la televisión durante una semana determinada. Sus resultados se resumen en el siguiente diagrama de caja y bigotes.
      </p>
      <div class="diagrama-box">
        <svg width="420" height="80" viewBox="0 0 420 80" xmlns="http://www.w3.org/2000/svg">
          <!-- Bigote izquierdo -->
          <line x1="40" y1="15" x2="40" y2="55" stroke="#111" stroke-width="1.4"/>
          <line x1="40" y1="35" x2="180" y2="35" stroke="#111" stroke-width="1.4"/>
          <!-- Caja -->
          <rect x="180" y="15" width="100" height="40" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Mediana -->
          <line x1="260" y1="15" x2="260" y2="55" stroke="#111" stroke-width="1.4"/>
          <!-- Bigote derecho -->
          <line x1="280" y1="35" x2="360" y2="35" stroke="#111" stroke-width="1.4"/>
          <line x1="360" y1="15" x2="360" y2="55" stroke="#111" stroke-width="1.4"/>
          <!-- Etiquetas -->
          <text x="36" y="72" font-family="Georgia, serif" font-size="13">8</text>
          <text x="172" y="72" font-family="Georgia, serif" font-size="13">15</text>
          <text x="252" y="72" font-family="Georgia, serif" font-size="13">19</text>
          <text x="275" y="72" font-family="Georgia, serif" font-size="13">20</text>
          <text x="356" y="72" font-family="Georgia, serif" font-style="italic" font-size="13">a</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span>El rango de los datos es $16$. <strong>Halle</strong> el valor de $a$.</div>
        <div class="puntos">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span><strong>Halle</strong> el valor del rango intercuartil.</div>
        <div class="puntos">[2]</div>
      </div>
      <p>
        El grupo de chicas vio un total de $180$ horas de televisión.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(c)</span><strong>Halle</strong> la media del número de horas que las chicas de este grupo dedicaron a ver la televisión esa semana.</div>
        <div class="puntos">[2]</div>
      </div>
      <p>
        Un grupo de $20$ chicos también registró el número de horas que dedicaron a ver la televisión esa misma semana. Sus resultados se resumen en la siguiente tabla.
      </p>
      <table class="datos">
        <tr>
          <td>$\\bar{x} = 21$</td>
          <td>$\\sigma = 3$</td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(d)</span><span class="apartado-label">(i)</span><strong>Halle</strong> el número total de horas que el grupo de chicos dedicó a ver la televisión esa semana.</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span><strong>Halle</strong> la media del número de horas que <strong>los 30</strong> chicos y chicas dedicaron a ver la televisión esa semana.</div>
        <div class="puntos">[5]</div>
      </div>
      <p>
        La semana siguiente, el grupo de chicos tuvo exámenes. Durante esa semana de exámenes, los chicos dedicaron la mitad de tiempo a ver la televisión en comparación con la semana anterior.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(e)</span>Para esa semana de exámenes, <strong>halle</strong></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(i)</span>la media del número de horas que el grupo de chicos dedicó a ver la televisión;</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span>la varianza del número de horas que el grupo de chicos dedicó a ver la televisión.</div>
        <div class="puntos">[5]</div>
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
