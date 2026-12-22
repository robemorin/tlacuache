import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Estadística: tallo y hojas, caja, frecuencia acumulada y media",
    tipo: 1,
    puntos: 15,
    traza: "2016MAYMSL01-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en hojas aparte (cuadernillo de respuestas). Empiece una página nueva para cada respuesta.</p>

      <span class="traza-tag">2016MAYMSL01-TZ1-08</span>
      </div>

      <p>Una escuela recolecta latas para reciclar con el fin de recaudar dinero. La clase de Sam tiene $20$ alumnos. El número de latas recolectadas por cada alumno de la clase de Sam se muestra en el siguiente diagrama de tallo y hojas.</p>

      <div style="display:flex; justify-content:center; align-items:flex-start; gap:30px; margin:10px 0;">
        <table class="tallo-hoja" style="margin:0;">
          <tr><th>Tallo</th><th>Hoja</th></tr>
          <tr><td>2</td><td>0, 1, 4, 9, 9</td></tr>
          <tr><td>3</td><td>1, 7, 7, 7, 8, 8</td></tr>
          <tr><td>4</td><td>1, 2, 2, 3, 5, 6, 7, 8</td></tr>
          <tr><td>5</td><td>0</td></tr>
        </table>
        <div style="font-family:Arial, sans-serif; font-size:0.9rem; margin-top:6px;">
          <strong>Clave: 3 | 1 representa 31 latas</strong>
        </div>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> la mediana del número de latas recolectadas.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <p>El siguiente diagrama de caja y bigotes también muestra el número de latas recolectadas por los alumnos de la clase de Sam.</p>

      <div class="figura-centrada">
        <svg width="360" height="72" viewBox="0 0 360 72" aria-label="Diagrama de caja y bigotes">
          <!-- a=20 (x=40), Q1=30 (x=130), Med=38 (x=220), b=44 (x=265), max=50 (x=320) -->
          <line x1="40" y1="15" x2="40" y2="45" stroke="#111" stroke-width="1.4"/>
          <line x1="40" y1="30" x2="130" y2="30" stroke="#111" stroke-width="1.4"/>
          <rect x="130" y="15" width="135" height="30" fill="none" stroke="#111" stroke-width="1.4"/>
          <line x1="220" y1="15" x2="220" y2="45" stroke="#111" stroke-width="1.4"/>
          <line x1="265" y1="30" x2="320" y2="30" stroke="#111" stroke-width="1.4"/>
          <line x1="320" y1="15" x2="320" y2="45" stroke="#111" stroke-width="1.4"/>
          <text x="40" y="63" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="13">a</text>
          <text x="130" y="63" text-anchor="middle" font-family="Georgia, serif" font-size="13">30</text>
          <text x="265" y="63" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="13">b</text>
          <text x="320" y="63" text-anchor="middle" font-family="Georgia, serif" font-size="13">50</text>
        </svg>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(b) (i) <strong>Escriba</strong> el valor de $a$.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(ii) El rango intercuartil es $14$. <strong>Halle</strong> el valor de $b$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(c) La clase de Sam recolectó $745$ latas. Quieren alcanzar una media de $40$ latas por alumno. ¿Cuántas latas más necesitan recolectar para lograr este objetivo?</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <p>Hay $80$ alumnos en la escuela.</p>

      <div class="inciso">
        <div class="inciso-texto">(d) Los alumnos recaudan $\\$0.10$ por cada lata reciclada.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(i) <strong>Halle</strong> la mayor cantidad de dinero recaudada por un alumno de la clase de Sam.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(ii) La siguiente curva de frecuencias acumuladas muestra las cantidades en dólares recaudadas por todos los alumnos de la escuela. <strong>Halle</strong> el porcentaje de alumnos de la escuela que recaudaron más dinero que cualquier alumno de la clase de Sam.</div>
        <div class="inciso-puntos">[5]</div>
      </div>

      <div class="figura-centrada">
        <tlacuache-ejes width="360" height="290" x-min="0" x-max="10" y-min="0" y-max="80" x-step="2" y-step="10" x-label="Cantidad recaudada (dólares)" y-label="Frecuencia acumulada" grid="major">
          <tlacuache-poli_fa x="0,1,2,3,4,5,6,8,10" y="0,3,10,22,48,64,70.5,76.5,80" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(e) La media del número de latas recolectadas es $39.4$. La desviación típica es $18.5$. Posteriormente, cada alumno recolecta $2$ latas más.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(i) <strong>Escriba</strong> la nueva media.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(ii) <strong>Escriba</strong> la nueva desviación típica.</div>
        <div class="inciso-puntos">[2]</div>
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
