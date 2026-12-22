import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Frecuencia acumulada, diagrama de caja y salarios por hora",
    tipo: 1,
    puntos: 15,
    traza: "2012NOVMSL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Los salarios semanales (en dólares) de $80$ empleados se muestran en la curva de frecuencia acumulada siguiente.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="460" height="390" viewBox="0 0 460 390" aria-label="Curva de frecuencia acumulada de salarios semanales">
          <!-- Origen (60, 340). Ancho x: 0 a 700 -> 350px (50px por cada 100). Alto y: 0 a 80 -> 320px (40px por cada 10). -->
          <!-- Cuadrícula secundaria (cada 20 en x = 10px, cada 2 en y = 8px) -->
          <g stroke="#cbd5e1" stroke-width="0.6">
            <line x1="70" y1="20" x2="70" y2="340"/><line x1="80" y1="20" x2="80" y2="340"/>
            <line x1="90" y1="20" x2="90" y2="340"/><line x1="100" y1="20" x2="100" y2="340"/>
            <line x1="120" y1="20" x2="120" y2="340"/><line x1="130" y1="20" x2="130" y2="340"/>
            <line x1="140" y1="20" x2="140" y2="340"/><line x1="150" y1="20" x2="150" y2="340"/>
            <line x1="170" y1="20" x2="170" y2="340"/><line x1="180" y1="20" x2="180" y2="340"/>
            <line x1="190" y1="20" x2="190" y2="340"/><line x1="200" y1="20" x2="200" y2="340"/>
            <line x1="220" y1="20" x2="220" y2="340"/><line x1="230" y1="20" x2="230" y2="340"/>
            <line x1="240" y1="20" x2="240" y2="340"/><line x1="250" y1="20" x2="250" y2="340"/>
            <line x1="270" y1="20" x2="270" y2="340"/><line x1="280" y1="20" x2="280" y2="340"/>
            <line x1="290" y1="20" x2="290" y2="340"/><line x1="300" y1="20" x2="300" y2="340"/>
            <line x1="320" y1="20" x2="320" y2="340"/><line x1="330" y1="20" x2="330" y2="340"/>
            <line x1="340" y1="20" x2="340" y2="340"/><line x1="350" y1="20" x2="350" y2="340"/>
            <line x1="370" y1="20" x2="370" y2="340"/><line x1="380" y1="20" x2="380" y2="340"/>
            <line x1="390" y1="20" x2="390" y2="340"/><line x1="400" y1="20" x2="400" y2="340"/>

            <line x1="60" y1="332" x2="410" y2="332"/><line x1="60" y1="324" x2="410" y2="324"/>
            <line x1="60" y1="316" x2="410" y2="316"/><line x1="60" y1="308" x2="410" y2="308"/>
            <line x1="60" y1="292" x2="410" y2="292"/><line x1="60" y1="284" x2="410" y2="284"/>
            <line x1="60" y1="276" x2="410" y2="276"/><line x1="60" y1="268" x2="410" y2="268"/>
            <line x1="60" y1="252" x2="410" y2="252"/><line x1="60" y1="244" x2="410" y2="244"/>
            <line x1="60" y1="236" x2="410" y2="236"/><line x1="60" y1="228" x2="410" y2="228"/>
            <line x1="60" y1="212" x2="410" y2="212"/><line x1="60" y1="204" x2="410" y2="204"/>
            <line x1="60" y1="196" x2="410" y2="196"/><line x1="60" y1="188" x2="410" y2="188"/>
            <line x1="60" y1="172" x2="410" y2="172"/><line x1="60" y1="164" x2="410" y2="164"/>
            <line x1="60" y1="156" x2="410" y2="156"/><line x1="60" y1="148" x2="410" y2="148"/>
            <line x1="60" y1="132" x2="410" y2="132"/><line x1="60" y1="124" x2="410" y2="124"/>
            <line x1="60" y1="116" x2="410" y2="116"/><line x1="60" y1="108" x2="410" y2="108"/>
            <line x1="60" y1="92" x2="410" y2="92"/><line x1="60" y1="84" x2="410" y2="84"/>
            <line x1="60" y1="76" x2="410" y2="76"/><line x1="60" y1="68" x2="410" y2="68"/>
            <line x1="60" y1="52" x2="410" y2="52"/><line x1="60" y1="44" x2="410" y2="44"/>
            <line x1="60" y1="36" x2="410" y2="36"/><line x1="60" y1="28" x2="410" y2="28"/>
          </g>
          <!-- Cuadrícula principal -->
          <g stroke="#64748b" stroke-width="0.9">
            <line x1="110" y1="20" x2="110" y2="340"/><line x1="160" y1="20" x2="160" y2="340"/>
            <line x1="210" y1="20" x2="210" y2="340"/><line x1="260" y1="20" x2="260" y2="340"/>
            <line x1="310" y1="20" x2="310" y2="340"/><line x1="360" y1="20" x2="360" y2="340"/>
            <line x1="410" y1="20" x2="410" y2="340"/>
            <line x1="60" y1="300" x2="410" y2="300"/><line x1="60" y1="260" x2="410" y2="260"/>
            <line x1="60" y1="220" x2="410" y2="220"/><line x1="60" y1="180" x2="410" y2="180"/>
            <line x1="60" y1="140" x2="410" y2="140"/><line x1="60" y1="100" x2="410" y2="100"/>
            <line x1="60" y1="60" x2="410" y2="60"/><line x1="60" y1="20" x2="410" y2="20"/>
          </g>
          <!-- Ejes -->
          <line x1="60" y1="340" x2="428" y2="340" stroke="#111" stroke-width="1.4"/>
          <polygon points="428,340 421,337 421,343" fill="#111"/>
          <line x1="60" y1="340" x2="60" y2="8" stroke="#111" stroke-width="1.4"/>
          <polygon points="60,8 57,15 63,15" fill="#111"/>
          <!-- Etiquetas eje x -->
          <text x="56" y="356" font-family="Georgia, serif" font-size="11">0</text>
          <text x="100" y="356" font-family="Georgia, serif" font-size="11">100</text>
          <text x="150" y="356" font-family="Georgia, serif" font-size="11">200</text>
          <text x="200" y="356" font-family="Georgia, serif" font-size="11">300</text>
          <text x="250" y="356" font-family="Georgia, serif" font-size="11">400</text>
          <text x="300" y="356" font-family="Georgia, serif" font-size="11">500</text>
          <text x="350" y="356" font-family="Georgia, serif" font-size="11">600</text>
          <text x="400" y="356" font-family="Georgia, serif" font-size="11">700</text>
          <text x="175" y="378" font-family="Georgia, serif" font-size="12">Salarios semanales (dólares)</text>
          <!-- Etiquetas eje y -->
          <text x="45" y="344" font-family="Georgia, serif" font-size="11">0</text>
          <text x="40" y="304" font-family="Georgia, serif" font-size="11">10</text>
          <text x="40" y="264" font-family="Georgia, serif" font-size="11">20</text>
          <text x="40" y="224" font-family="Georgia, serif" font-size="11">30</text>
          <text x="40" y="184" font-family="Georgia, serif" font-size="11">40</text>
          <text x="40" y="144" font-family="Georgia, serif" font-size="11">50</text>
          <text x="40" y="104" font-family="Georgia, serif" font-size="11">60</text>
          <text x="40" y="64" font-family="Georgia, serif" font-size="11">70</text>
          <text x="40" y="24" font-family="Georgia, serif" font-size="11">80</text>
          <text x="18" y="180" font-family="Georgia, serif" font-size="12" transform="rotate(-90, 18, 180)" text-anchor="middle">Frecuencia acumulada</text>
          <!-- Curva de frecuencia acumulada: (50,0)->(85,340), (100,1)->(110,336), (200,5)->(160,320), (300,15)->(210,280), (330,20)->(225,260), (400,40)->(260,180), (470,60)->(295,100), (500,65)->(310,80), (600,75)->(360,40), (700,80)->(410,20) -->
          <path d="M 85 340 C 125 338, 145 328, 160 320 C 185 306, 200 293, 210 280 C 230 254, 245 220, 260 180 C 275 140, 290 105, 310 80 C 330 58, 350 45, 410 20" fill="none" stroke="#111" stroke-width="1.8"/>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; (i) &nbsp; <strong>Escriba</strong> la mediana del salario semanal.<br><span style="margin-left: 26px;">(ii) &nbsp; <strong>Halle</strong> el rango intercuartil de los salarios semanales.</span></div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p>El siguiente diagrama de caja y bigotes muestra los salarios semanales de los empleados.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="400" height="85" viewBox="0 0 400 85" aria-label="Diagrama de caja y bigotes">
          <!-- Eje -->
          <line x1="25" y1="60" x2="375" y2="60" stroke="#111" stroke-width="1.2"/>
          <!-- Bigote izquierdo: x=60 (50) -->
          <line x1="60" y1="20" x2="60" y2="40" stroke="#111" stroke-width="1.4"/>
          <line x1="60" y1="30" x2="175" y2="30" stroke="#111" stroke-width="1.4"/>
          <!-- Caja: Q1=175 (a), Mediana=220 (b), Q3=250 (470) -->
          <rect x="175" y="18" width="75" height="24" fill="none" stroke="#111" stroke-width="1.4"/>
          <line x1="220" y1="18" x2="220" y2="42" stroke="#111" stroke-width="1.4"/>
          <!-- Bigote derecho: x=335 (c) -->
          <line x1="250" y1="30" x2="335" y2="30" stroke="#111" stroke-width="1.4"/>
          <line x1="335" y1="20" x2="335" y2="40" stroke="#111" stroke-width="1.4"/>
          <!-- Marcas en el eje -->
          <line x1="60" y1="57" x2="60" y2="63" stroke="#111" stroke-width="1.2"/>
          <text x="53" y="77" font-family="Georgia, serif" font-size="12">50</text>
          <line x1="175" y1="57" x2="175" y2="63" stroke="#111" stroke-width="1.2"/>
          <text x="171" y="77" font-family="Georgia, serif" font-style="italic" font-size="12">a</text>
          <line x1="220" y1="57" x2="220" y2="63" stroke="#111" stroke-width="1.2"/>
          <text x="216" y="77" font-family="Georgia, serif" font-style="italic" font-size="12">b</text>
          <line x1="250" y1="57" x2="250" y2="63" stroke="#111" stroke-width="1.2"/>
          <text x="239" y="77" font-family="Georgia, serif" font-size="12">470</text>
          <line x1="335" y1="57" x2="335" y2="63" stroke="#111" stroke-width="1.2"/>
          <text x="331" y="77" font-family="Georgia, serif" font-style="italic" font-size="12">c</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Escriba</strong> el valor de:<br><span style="margin-left: 26px;">(i) &nbsp; $a$;</span><br><span style="margin-left: 26px;">(ii) &nbsp; $b$;</span><br><span style="margin-left: 26px;">(iii) &nbsp; $c$.</span></div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>A los empleados se les paga $\\$20$ por hora.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Halle</strong> la mediana del número de <strong>horas</strong> trabajadas por semana.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp; <strong>Halle</strong> el número de empleados que trabajan más de $25$ horas por semana.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(i) Mediana $= 400$ (dólares)</span><span style="font-weight:700; white-space:nowrap;">A1 [1]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(ii) $Q_1 = 330$, $Q_3 = 470 \\implies \\text{RIC} = 140$ (dólares)</span><span style="font-weight:700; white-space:nowrap;">(A1)(A1) A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(i) $a = 330$; (ii) $b = 400$; (iii) $c = 700$</span><span style="font-weight:700; white-space:nowrap;">A1 A1 A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $\\text{Horas} = \\dfrac{400}{20} = 20$ horas por semana</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) $25 \\times 20 = 500$ dólares. De la gráfica, $65$ personas ganan $\\le 500$, luego $80 - 65 = 15$ personas trabajan más de $25$ horas.</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) (A1) (A1) A1 [5]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
