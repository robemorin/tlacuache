import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.5. Prueba t de Student para medias",
    titulo: "Prueba t de Student para tiempos de reacción al conducir",
    tipo: 1,
    puntos: 6,
    traza: "2022MAYAISL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se realizó un estudio para investigar si el tiempo medio de reacción de los conductores que hablan por teléfono móvil es igual al tiempo medio de reacción de los conductores que hablan con los pasajeros del vehículo. Se seleccionaron al azar dos grupos independientes para el estudio.</p>
      <p>Para recopilar los datos, cada conductor fue colocado en un simulador de automóvil y se le pidió que hablara por teléfono móvil o que hablara con un pasajero. A cada conductor se le indicó que aplicara los frenos tan pronto como viera aparecer una luz roja frente al automóvil. Los tiempos de reacción de los conductores, en segundos, se registraron como se muestra en la siguiente tabla.</p>
      <table class="ib-table">
        <tr>
          <th>Hablando por teléfono móvil</th>
          <th>Hablando con un pasajero</th>
        </tr>
        <tr><td>$0.69$</td><td>$0.67$</td></tr>
        <tr><td>$0.87$</td><td>$0.86$</td></tr>
        <tr><td>$0.98$</td><td>$0.60$</td></tr>
        <tr><td>$1.04$</td><td>$0.81$</td></tr>
        <tr><td>$0.79$</td><td>$0.76$</td></tr>
        <tr><td>$0.87$</td><td>$0.71$</td></tr>
        <tr><td>$0.71$</td><td>$0.74$</td></tr>
      </table>
      <p>Con un nivel de significación del $10\\%$, se utilizó una prueba $t$ para comparar los tiempos medios de reacción de los dos grupos. Se supone que cada conjunto de datos sigue una distribución normal y que las varianzas poblacionales son iguales.</p>
      <p>Sean $\\mu_1$ y $\\mu_2$ las medias poblacionales de los dos grupos. La hipótesis nula para esta prueba es $\\text{H}_0 : \\mu_1 - \\mu_2 = 0$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Indique</strong> la hipótesis alternativa.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el valor $p$ para esta prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c)
          <div class="subapartado">(i) <strong>Indique</strong> la conclusión de la prueba. <strong>Justifique</strong> su respuesta.</div>
          <div class="subapartado">(ii) <strong>Indique</strong> qué significa su conclusión en el contexto del problema.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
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
