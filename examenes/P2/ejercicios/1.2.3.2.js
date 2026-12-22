import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.3. Aplicaciones de crecimiento y decrecimiento",
    titulo: "Progresiones aritmética y geométrica en admisiones",
    tipo: 1,
    puntos: 16,
    traza: "2021NOVAISL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En el equipo de admisiones de una nueva universidad están tratando de predecir el número de solicitudes de alumnos que recibirán cada año.</p>
      <p>Sea $n$ el número de años que lleva funcionando la universidad. El equipo de admisiones obtiene los siguientes datos correspondientes a los dos primeros años.</p>

      <table class="ib-table">
        <thead>
          <tr>
            <th>Año ($n$)</th>
            <th>Número de solicitudes recibidas el año $n$</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>12 300</td>
          </tr>
          <tr>
            <td>2</td>
            <td>12 669</td>
          </tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> el aumento porcentual de las solicitudes entre el primer año y el segundo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Se supone que el número de alumnos que solicitan plaza en esta universidad cada año sigue una progresión geométrica $u_n$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Escriba</strong> la razón común de la progresión.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> una expresión para $u_n$.</div>
          <div class="subapartado">(iii) <strong>Halle</strong> el número de solicitudes de alumnos que la universidad espera recibir cuando $n = 11$. Exprese la respuesta redondeando al número entero más próximo.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>El primer año, esta universidad tenía $10\\,380$ plazas disponibles para solicitantes. El equipo de admisiones anunció que, cada año, aumentaría en $600$ el número de plazas disponibles.</p>
      <p>Sea $v_n$ el número de plazas que hay disponibles en esta universidad el año $n$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> una expresión para $v_n$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Durante los $10$ primeros años de funcionamiento de la universidad, se han cubierto todas las plazas. Los alumnos que consiguen plaza pagan $\\text{USD } 80$ cada uno en concepto de cuota de admisión.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> la cantidad total que se ha pagado a la universidad en concepto de cuotas de admisión durante los $10$ primeros años.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Cuando $n = k$, el número de plazas disponibles superará, por vez primera, el número de alumnos que solicitan plaza.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Indique</strong> si, para todo $n &gt; k$, la universidad tendrá plazas disponibles para todos los solicitantes. <strong>Justifique</strong> su respuesta.</div>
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
