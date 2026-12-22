import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.2. Distribución Binomial",
    titulo: "Distribución binomial: valor esperado y probabilidad",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYMSL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> 
        En una gran universidad, la probabilidad de que un estudiante sea zurdo es $0.08$. Se selecciona al azar una muestra de $150$ estudiantes de la universidad. Sea $k$ el número esperado de estudiantes zurdos en esta muestra.
      </p>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;<strong>Halle</strong> $k$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;<strong>A partir de lo anterior, halle</strong> la probabilidad de que</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subincisos">
        <div class="inciso-texto">(i) &nbsp;exactamente $k$ estudiantes sean zurdos;</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subincisos">
        <div class="inciso-texto">(ii) &nbsp;menos de $k$ estudiantes sean zurdos.</div>
        <div class="inciso-puntos">[4]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
