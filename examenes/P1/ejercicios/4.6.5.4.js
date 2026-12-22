import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.5. Prueba t de Student para medias",
    titulo: "Prueba t de Student: memoria en bilingües y monolingües",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAISL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Carys cree que, en una prueba de retención de memoria, la puntuación media de las personas bilingües ($\\mu_b$) será mayor que la puntuación media de las personas monolingües ($\\mu_m$). Carys aplicó una prueba de retención de memoria a una muestra aleatoria de estudiantes de su clase. Los resultados se muestran en las dos tablas.</p>
      <table class="ib-table">
        <thead>
          <tr><th></th><th colspan="10">Puntuaciones</th></tr>
        </thead>
        <tbody>
          <tr><th>Bilingües</th><td>$100$</td><td>$94$</td><td>$100$</td><td>$90$</td><td>$100$</td><td>$94$</td><td>$98$</td><td>$98$</td><td>$98$</td><td>$98$</td></tr>
        </tbody>
      </table>
      <table class="ib-table">
        <thead>
          <tr><th></th><th colspan="8">Puntuaciones</th></tr>
        </thead>
        <tbody>
          <tr><th>Monolingües</th><td>$97$</td><td>$92$</td><td>$88$</td><td>$98$</td><td>$88$</td><td>$94$</td><td>$100$</td><td>$100$</td></tr>
        </tbody>
      </table>
      <p>Carys realiza una prueba $t$ de una cola con un nivel de significación del $5\\%$. Se asume que las puntuaciones siguen una distribución normal y que las muestras tienen varianzas iguales.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Indique</strong> las hipótesis nula y alternativa.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el valor $p$ para esta prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Indique</strong> la conclusión de la prueba en el contexto de la pregunta. <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $H_0: \\mu_b = \\mu_m$ y $H_1: \\mu_b > \\mu_m$</span><span style="font-weight:700; white-space:nowrap;">A1 A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Valor $p = 0.119 \\quad (0.119395\\dots)$</span><span style="font-weight:700; white-space:nowrap;">A2 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Como $0.119395\\dots > 0.05$, no se rechaza $H_0$: no hay evidencia suficiente para concluir que las personas bilingües tienen mejor retención de memoria que las monolingües.</span><span style="font-weight:700; white-space:nowrap;">R1 A1 [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
