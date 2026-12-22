import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.1. Ecuaciones cuadráticas",
    titulo: "Trayectoria parabólica de una pelota de baloncesto",
    tipo: 1,
    puntos: 8,
    traza: "2023MAYAISL01-TZ2-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un jugador lanza una pelota de baloncesto. La altura de la pelota de baloncesto se modela mediante</p>
      $$h(t) = -4.75t^2 + 8.75t + 1.5, \\quad t \\ge 0,$$
      <p>donde $h$ es la altura de la pelota sobre el suelo, en metros, y $t$ es el tiempo, en segundos, después de haber sido lanzada.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> cuánto tiempo tarda la pelota de baloncesto en alcanzar su altura máxima.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Suponiendo que ningún jugador atrapa la pelota de baloncesto, <strong>halle</strong> cuánto tiempo tardaría la pelota en tocar el suelo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Otro jugador atrapa la pelota de baloncesto cuando está a una altura de $1.2\\text{ metros}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $t$ cuando este jugador atrapa la pelota de baloncesto.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> dos limitaciones de usar $h(t)$ para modelar la altura de la pelota de baloncesto.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
