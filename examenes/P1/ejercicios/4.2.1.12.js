import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Frecuencias acumuladas: mediana, horas y salarios",
    tipo: 1,
    puntos: 14,
    traza: "2017MAYMSL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto (hojas aparte). Empiece una página nueva para cada respuesta.</p>

      </div>
      <p>Una ciudad contrató a $160$ empleados para trabajar en un festival. La siguiente curva de frecuencias acumuladas muestra el número de horas que trabajaron los empleados durante el festival.</p>
      <div class="inciso">
        <div class="inciso-texto">
          (a)
          <div class="subincisos">
            <div>(i) <strong>Halle</strong> la mediana del número de horas trabajadas por los empleados.</div>
            <div>(ii) <strong>Escriba</strong> el número de empleados que trabajaron $50$ horas o menos.</div>
          </div>
        </div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="figura-box">
        <tlacuache-ejes width="440" height="320" x-min="0" x-max="70" y-min="0" y-max="160"
          x-step="10" y-step="20" x-label="Número de horas trabajadas" y-label="Número de empleados" grid="major">
          <tlacuache-poli_fa x="5,10,20,25,30,35,40,45,50,60,70" y="0,2,10,18,30,50,80,112,130,150,160" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>
      <p>La ciudad pagó a cada empleado $£8$ por hora por las primeras $40$ horas trabajadas, y $£10$ por hora por cada hora trabajada después de las primeras $40$ horas.</p>
      <div class="inciso">
        <div class="inciso-texto">
          (b) <strong>Halle</strong> la cantidad de dinero que ganó un empleado por trabajar
          <div class="subincisos">
            <div>(i) $40$ horas;</div>
            <div>(ii) $43$ horas.</div>
          </div>
        </div>
        <div class="inciso-puntos">[4]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Halle</strong> el número de empleados que ganaron $£200$ o menos.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(d) Solo $10$ empleados ganaron más de $£k$. <strong>Halle</strong> el valor de $k$.</div>
        <div class="inciso-puntos">[4]</div>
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
