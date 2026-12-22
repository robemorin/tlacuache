import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.4. Medidas de dispersión (rango, rango intercuartil, desviación estándar)",
    titulo: "Estadística: transformaciones y frecuencia acumulada",
    tipo: 1,
    puntos: 16,
    traza: "2016NOVMSL02-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto (hojas aparte). Empiece una página nueva para cada respuesta.</p>

      </div>
      <p>A diez alumnos se les hizo una encuesta preguntándoles cuántas horas, $x$, habían estado navegando en Internet durante la semana $1$ del año escolar. Los resultados de la encuesta se muestran a continuación.</p>
      <p style="text-align:center;">$$\\sum_{i=1}^{10} x_i = 252, \\quad \\sigma = 5 \\quad \\text{y} \\quad \\text{mediana} = 27.$$</p>
      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> la media del número de horas que estuvieron navegando en Internet.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">
          (b) Durante la semana $2$, los alumnos estuvieron trabajando en un proyecto importante y cada uno de ellos estuvo cinco horas adicionales navegando en Internet. Para esta semana $2$, <strong>escriba</strong>
          <div class="subincisos">
            <div>(i) la media;</div>
            <div>(ii) la desviación típica.</div>
          </div>
        </div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">
          (c) Durante la semana $3$, cada alumno estuvo navegando en Internet un $5\\%$ menos de tiempo que durante la semana $1$. Para esta semana $3$, <strong>halle</strong>
          <div class="subincisos">
            <div>(i) la mediana;</div>
            <div>(ii) la varianza.</div>
          </div>
        </div>
        <div class="inciso-puntos">[6]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">
          (d) Durante la semana $4$, la encuesta se amplió a los $200$ alumnos del colegio. Los resultados se muestran en el siguiente gráfico de frecuencias acumuladas.
          <div class="subincisos">
            <div>(i) <strong>Halle</strong> el número de alumnos que estuvieron entre $25$ y $30$ horas navegando en Internet.</div>
            <div>(ii) Sabiendo que el $10\\%$ de los alumnos estuvo más de $k$ horas navegando en Internet, <strong>halle</strong> el valor máximo de $k$.</div>
          </div>
        </div>
        <div class="inciso-puntos">[6]</div>
      </div>
      <div class="figura-box">
        <tlacuache-ejes width="460" height="360" x-min="0" x-max="40" y-min="0" y-max="200"
          x-step="5" y-step="20" x-label="Número de horas" y-label="Número de alumnos" grid="major">
          <tlacuache-poli_fa x="5,10,15,20,25,27,30,35,40" y="0,10,22,40,80,120,150,180,200" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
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
