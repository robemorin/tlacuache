import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.3. Área bajo la curva",
    titulo: "Análisis gráfico de f', mínimo local y área definida",
    tipo: 1,
    puntos: 14,
    traza: "2015MAYMSL01-TZ2-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere una función $f$ con dominio $-3 &lt; x &lt; 3$. El siguiente diagrama muestra el gráfico de $f'$, la derivada de $f$.</p>

    <div class="figura">
      <svg width="280" height="205" viewBox="0 0 280 205" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Ejes: origen en (135, 95) -->
        <line x1="20" y1="95" x2="258" y2="95" stroke="#111" stroke-width="1.3"/>
        <polyline points="251,90 258,95 251,100" fill="none" stroke="#111" stroke-width="1.3"/>
        <line x1="135" y1="192" x2="135" y2="15" stroke="#111" stroke-width="1.3"/>
        <polyline points="130,22 135,15 140,22" fill="none" stroke="#111" stroke-width="1.3"/>
        <!-- Curva f': tangente en a=(75,95), máximo en b=(110,76), corta en 0=(135,95), mínimo en c=(185,172), corta en d=(212,95) -->
        <path d="M 48,42 C 58,76 66,95 75,95 C 88,95 98,76 110,76 C 122,76 128,86 135,95 C 150,118 168,172 185,172 C 202,172 208,125 212,95 C 216,70 220,45 224,25" fill="none" stroke="#111" stroke-width="1.5"/>
        <!-- Marcas -->
        <text x="125" y="16" font-family="Georgia, serif" font-size="13" font-style="italic">y</text>
        <text x="260" y="102" font-family="Georgia, serif" font-size="13" font-style="italic">x</text>
        <text x="41" y="109" font-family="Georgia, serif" font-size="11">−3</text>
        <text x="72" y="109" font-family="Georgia, serif" font-size="12" font-style="italic">a</text>
        <text x="107" y="109" font-family="Georgia, serif" font-size="12" font-style="italic">b</text>
        <text x="124" y="108" font-family="Georgia, serif" font-size="11">0</text>
        <text x="182" y="109" font-family="Georgia, serif" font-size="12" font-style="italic">c</text>
        <text x="203" y="109" font-family="Georgia, serif" font-size="12" font-style="italic">d</text>
        <text x="223" y="109" font-family="Georgia, serif" font-size="11">3</text>
        <text x="38" y="65" font-family="Georgia, serif" font-size="13" font-style="italic">f'</text>
      </svg>
    </div>

    <p>El gráfico de $f'$ tiene intersecciones con el eje $x$ en $x = a$, $x = 0$ y $x = d$. Hay un máximo local en $x = b$ y mínimos locales en $x = a$ y en $x = c$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> todos los posibles valores de $x$ para los cuales el gráfico de $f$ es decreciente.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Halle</strong> el valor de $x$ donde el gráfico de $f$ tiene un mínimo local.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>Justifique</strong> su respuesta.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) El área total de la región encerrada por el gráfico de $f'$ y el eje $x$ es $15$. Dado que $f(a) = 3$ y $f(d) = -1$, <strong>halle</strong> el valor de $f(0)$.</div>
      <div class="inciso-puntos">[8]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $f'(x) \\le 0 \\implies 0 &lt; x &lt; d$ (aceptar $0 \\le x \\le d$)</span><span style="font-weight:700; white-space:nowrap;">(M1) A2 N3 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) (i) $x = d$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) El signo de $f'$ cambia de negativo a positivo en $x = d$</span><span style="font-weight:700; white-space:nowrap;">R1 N1 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Área total $= \\int_a^0 f'(x)\\,\\text{d}x - \\int_0^d f'(x)\\,\\text{d}x = 15$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 (M1)(M1)(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$(f(0) - f(a)) - (f(d) - f(0)) = 15 \\implies 2f(0) - 3 - (-1) = 15 \\implies 2f(0) = 17 \\implies f(0) = 8.5$</span><span style="font-weight:700; white-space:nowrap;">A1 (A1) A1 N2 [8]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
