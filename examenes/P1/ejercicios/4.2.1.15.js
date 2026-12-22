import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Mediana y rango intercuartil en curva de frecuencia acumulada",
    tipo: 1,
    puntos: 5,
    traza: "2012MAYMSL01-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-titulo">SECCIÓN A</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en los espacios provistos. Puede continuar el procedimiento debajo de las líneas si es necesario.</p>

      <p>La siguiente curva de frecuencias acumuladas representa las calificaciones obtenidas por $100$ alumnos.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="440" height="420" x-min="0" x-max="100" y-min="0" y-max="100"
            x-step="10" y-step="5" x-label="Calificación" y-label="Frecuencia acumulada" grid="both">
          <tlacuache-poli_fa x="0,10,20,30,40,50,56,60,70,80,90,100" y="0,4,9,16,25,40,50,57,75,88,96,100" color="black" lineWidth="2"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
          <div class="apartado-texto" style="flex:1;">(a) &nbsp;<strong>Halle</strong> la mediana de las calificaciones.</div>
          <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
        </div>
        <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
          <div class="apartado-texto" style="flex:1;">(b) &nbsp;<strong>Halle</strong> el rango intercuartil.</div>
          <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
        </div>

        <div style="margin-top: 14px;">
          <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
        </div>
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
