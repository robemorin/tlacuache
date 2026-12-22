import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.1. Funciones seno y coseno",
    titulo: "Modelo sinusoidal de mareas y profundidad en un puerto",
    tipo: 1,
    puntos: 15,
    traza: "2023MAYAISL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La profundidad del agua, $w$ metros, en un determinado puerto puede modelarse mediante la función $w(t) = a\\cos(bt^\\circ) + d$, donde $t$ es el tiempo transcurrido, en minutos, después de las $06{:}00$.</p>
      <p>El 20 de enero, la primera marea alta ocurre a las $06{:}00$, momento en el cual la profundidad del agua es de $18\\text{ m}$. La siguiente marea baja ocurre a las $12{:}15$, cuando la profundidad del agua es de $4\\text{ m}$. Esto se muestra en el diagrama.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="460" height="250" x-min="0" x-max="480" y-min="0" y-max="20"
            x-step="60" y-step="4" x-label="t" y-label="w(t)" grid="major">
          <tlacuache-plot fn="7*cos(0.48*x*pi/180) + 11" x-min="0" x-max="480" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $a$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $d$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el período de la función en minutos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el valor de $b$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Naomi está navegando hacia el puerto en la mañana del 20 de enero. Las embarcaciones solo pueden entrar o salir del puerto cuando la profundidad del agua es de al menos $6\\text{ m}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> la última hora antes de las $12{:}00$, aproximada al minuto más cercano, a la que Naomi puede entrar al puerto.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Halle</strong> el intervalo de tiempo (en minutos) entre las $06{:}00$ y las $15{:}00$ del 20 de enero durante el cual Naomi <strong>no puede</strong> entrar ni salir del puerto.</div>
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
