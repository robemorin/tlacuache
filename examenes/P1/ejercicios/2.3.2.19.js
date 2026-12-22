import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Función cuadrática: raíces, eje de simetría y vértice",
    tipo: 1,
    puntos: 15,
    traza: "2015MAYMSL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = a(x + 3)(x - 1)$. El siguiente diagrama muestra una parte del gráfico de $f$.</p>

    <div class="figura">
      <svg width="260" height="200" viewBox="0 0 260 200" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Ejes: origen en (165, 160) -->
        <line x1="20" y1="160" x2="242" y2="160" stroke="#111" stroke-width="1.3"/>
        <polyline points="235,155 242,160 235,165" fill="none" stroke="#111" stroke-width="1.3"/>
        <line x1="165" y1="190" x2="165" y2="15" stroke="#111" stroke-width="1.3"/>
        <polyline points="160,22 165,15 170,22" fill="none" stroke="#111" stroke-width="1.3"/>
        <!-- Parábola f(x) = -4(x+3)(x-1): raíces en x=-3 (X=45) y x=1 (X=205), vértice en x=-1 (X=125, Y=24), corte y en (165, 58) -->
        <path d="M 38,186 Q 125,-112 212,186" fill="none" stroke="#111" stroke-width="1.5"/>
        <!-- Etiquetas -->
        <text x="155" y="16" font-family="Georgia, serif" font-size="13" font-style="italic">y</text>
        <text x="244" y="166" font-family="Georgia, serif" font-size="13" font-style="italic">x</text>
        <text x="171" y="61" font-family="Georgia, serif" font-size="12">12</text>
        <text x="35" y="175" font-family="Georgia, serif" font-size="13" font-style="italic">p</text>
        <text x="195" y="175" font-family="Georgia, serif" font-size="13" font-style="italic">q</text>
        <text x="66" y="102" font-family="Georgia, serif" font-size="13" font-style="italic">f</text>
      </svg>
    </div>

    <p>El gráfico tiene intersecciones con el eje $x$ en $(p, 0)$ y $(q, 0)$, y una intersección con el eje $y$ en $(0, 12)$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) <strong>Escriba</strong> el valor de $p$ y el de $q$.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>Halle</strong> el valor de $a$.</div>
      <div class="inciso-puntos">[6]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> la ecuación del eje de simetría del gráfico de $f$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Halle</strong> el mayor valor de $f$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <p>La función $f$ también se puede escribir como $f(x) = a(x - h)^2 + k$.</p>
    <div class="inciso">
      <div class="inciso-texto">(d) <strong>Halle</strong> el valor de $h$ y el de $k$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) (i) $p = -3$, $q = 1$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1A1 N3</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) $f(0) = 12 \\implies a(3)(-1) = 12 \\implies a = -4$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 N2 [6]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $x = \\dfrac{-3 + 1}{2} \\implies x = -1$ (debe ser una ecuación)</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 N3 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $f(-1) = -4(-1 + 3)(-1 - 1) = -4(2)(-2) = 16$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 N2 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) Vértice $(-1, 16) \\implies h = -1$, $k = 16$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1A1 N3 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
