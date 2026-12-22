import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Curva de frecuencia acumulada: mediana y percentiles",
    tipo: 1,
    puntos: 6,
    traza: "2011NOVMSL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente curva de frecuencias acumuladas representa las estaturas de $200$ chicos de dieciséis años.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="440" height="300" x-min="150" x-max="190" y-min="0" y-max="200"
            x-step="5" y-step="20" x-label="Estatura (cm)" y-label="Frecuencia acumulada" grid="both">
          <tlacuache-poli_fa x="155,160,161,165,166,170,174,175,180,185,190" y="0,10,12,30,36,64,100,112,164,188,200" color="black" lineWidth="2"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>
      <p>Utilice el gráfico para responder a lo siguiente.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el valor de la mediana.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Se elige un chico al azar. <strong>Halle</strong> la probabilidad de que mida menos de $161\\text{ cm}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Sabiendo que el $82\\%$ de los chicos mide más de $h\\text{ cm}$, <strong>halle</strong> $h$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="7" color="gray" alto="28"></tlacuache-renglon>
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
