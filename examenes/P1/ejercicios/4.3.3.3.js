import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.3. Coeficiente de correlación de rangos de Spearman",
    titulo: "Correlación de Spearman en pruebas de decatlón",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAISL01-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El decatlón es una competición en la que los atletas compiten en diez pruebas. Dos de esas pruebas son el salto de longitud y el salto de altura. En ambas pruebas, una mayor distancia significa una mejor clasificación.</p>
      <p>La tabla muestra los resultados de estas dos pruebas en el Campeonato Mundial.</p>
      <table class="ib-table">
        <thead>
          <tr>
            <th rowspan="2">País del atleta</th>
            <th colspan="2">Prueba</th>
            <th colspan="2">Clasificación</th>
          </tr>
          <tr>
            <th>Salto de longitud ($\\text{m}$)</th>
            <th>Salto de altura ($\\text{m}$)</th>
            <th>Rango salto de longitud</th>
            <th>Rango salto de altura</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Alemania</td><td>$7.64$</td><td>$2.11$</td><td>$1$</td><td></td></tr>
          <tr><td>Francia</td><td>$7.52$</td><td>$2.08$</td><td>$2$</td><td></td></tr>
          <tr><td>Estonia</td><td>$7.49$</td><td>$1.84$</td><td>$3$</td><td></td></tr>
          <tr><td>Canadá</td><td>$7.44$</td><td>$2.02$</td><td>$4$</td><td></td></tr>
          <tr><td>Países Bajos</td><td>$7.33$</td><td>$2.05$</td><td>$5$</td><td></td></tr>
          <tr><td>Ucrania</td><td>$7.28$</td><td>$2.02$</td><td>$6$</td><td></td></tr>
          <tr><td>Argelia</td><td>$7.22$</td><td>$1.90$</td><td>$7$</td><td></td></tr>
          <tr><td>Austria</td><td>$7.11$</td><td>$1.87$</td><td>$8$</td><td></td></tr>
          <tr><td>Granada</td><td>$6.98$</td><td>$1.99$</td><td>$9$</td><td></td></tr>
          <tr><td>Japón</td><td>$6.64$</td><td>$1.96$</td><td>$10$</td><td></td></tr>
        </tbody>
      </table>
      <p>Se utiliza el coeficiente de correlación por rangos de Spearman para determinar si existe una correlación lineal entre la clasificación de un atleta en salto de longitud y su clasificación en salto de altura.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> la tabla para mostrar las clasificaciones de los atletas en salto de altura.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor del coeficiente de correlación por rangos de Spearman $r_s$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>El entrenador utiliza la siguiente guía para determinar la fuerza de la correlación entre las clasificaciones de salto de longitud y salto de altura.</p>
      <table class="ib-table">
        <thead>
          <tr><th>$|r_s|$</th><th>Fuerza</th></tr>
        </thead>
        <tbody>
          <tr><td>$0.000\\text{ a }0.199$</td><td>Muy débil</td></tr>
          <tr><td>$0.200\\text{ a }0.399$</td><td>Débil</td></tr>
          <tr><td>$0.400\\text{ a }0.599$</td><td>Moderada</td></tr>
          <tr><td>$0.600\\text{ a }0.799$</td><td>Fuerte</td></tr>
          <tr><td>$0.800\\text{ a }1.000$</td><td>Muy fuerte</td></tr>
        </tbody>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Indique</strong> la fuerza de la correlación entre las clasificaciones según la tabla e <strong>interprete</strong> este resultado en el contexto de la pregunta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Rangos de salto de altura (en orden de la tabla): $1, \\; 2, \\; 10, \\; 4.5, \\; 3, \\; 4.5, \\; 8, \\; 9, \\; 6, \\; 7$</span><span style="font-weight:700; white-space:nowrap;">A1 A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $r_s = 0.541 \\quad (0.541035\\dots)$ (aceptar $0.539$ con fórmula de empates)</span><span style="font-weight:700; white-space:nowrap;">A2 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Correlación moderada; a medida que mejora/aumenta la clasificación en salto de longitud, es probable que mejore/aumente la clasificación en salto de altura.</span><span style="font-weight:700; white-space:nowrap;">A1 A1 [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
