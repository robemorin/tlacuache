import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Progresión aritmética (S_n) y progresión geométrica",
    tipo: 1,
    puntos: 14,
    traza: "2023MAYAASL01-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 14]</span>
      </div>

      <p><strong>${i}.</strong> Considere la progresión aritmética $u_1, u_2, u_3, \\dots$.</p>
      <p>La suma de los $n$ primeros términos de esta progresión viene dada por $S_n = n^2 + 4n$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span></div>
        <div class="puntos"></div>
      </div>
      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(i)</span><strong>Halle</strong> la suma de los cinco primeros términos.</div>
        <div class="puntos"></div>
      </div>
      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span>Sabiendo que $S_6 = 60$, <strong>halle</strong> $u_6$.</div>
        <div class="puntos">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Halle</strong> $u_1$.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span><strong>A partir de lo anterior o de cualquier otro modo, escriba</strong> una expresión para $u_n$ en función de $n$.</div>
        <div class="puntos">[3]</div>
      </div>

      <p style="margin-top:10px;">Considere una progresión geométrica, $v_n$, donde $v_2 = u_1$ y $v_4 = u_6$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span><strong>Halle</strong> los posibles valores de la razón común, $r$.</div>
        <div class="puntos">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(e)</span>Sabiendo que $v_{99} < 0$, <strong>halle</strong> $v_5$.</div>
        <div class="puntos">[2]</div>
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
