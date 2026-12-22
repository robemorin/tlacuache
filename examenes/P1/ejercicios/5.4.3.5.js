import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.3. Área bajo la curva",
    titulo: "Recta normal a parábola y área entre curva y recta",
    tipo: 1,
    puntos: 16,
    traza: "2017NOVMSL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> No escriba soluciones en esta página. Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto. Empiece una página nueva para cada respuesta.</p>

      </div>
      <p>Sea $f(x) = x^2 - x$, para $x \\in \\mathbb{R}$. La siguiente figura muestra una parte del gráfico de $f$.</p>
      <div class="figura-nota">la figura no está dibujada a escala</div>
      <div class="figura-box">
        <svg width="220" height="145" viewBox="0 0 220 145" xmlns="http://www.w3.org/2000/svg">
          <line x1="25" y1="115" x2="195" y2="115" stroke="#111" stroke-width="1.2" />
          <polyline points="189,111 196,115 189,119" fill="none" stroke="#111" stroke-width="1.2" />
          <line x1="100" y1="138" x2="100" y2="14" stroke="#111" stroke-width="1.2" />
          <polyline points="96,20 100,13 104,20" fill="none" stroke="#111" stroke-width="1.2" />
          <!-- Parabola y = x^2 - x: (0,0)->(100,115), (0.5,-0.25)->(115,123), (1,0)->(130,115) -->
          <path d="M 55 18 Q 115 228, 175 18" fill="none" stroke="#111" stroke-width="1.6" />
          <text x="198" y="120" font-family="Georgia, serif" font-style="italic" font-size="12" fill="#111">x</text>
          <text x="88" y="18" font-family="Georgia, serif" font-style="italic" font-size="12" fill="#111">y</text>
          <text x="160" y="55" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#111">f</text>
          <text x="128" y="130" font-family="Georgia, serif" font-size="13" fill="#111">P</text>
        </svg>
      </div>
      <p>El gráfico de $f$ corta al eje $x$ en el origen y en el punto $\\text{P}(1, 0)$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;<strong>Muestre que</strong> $f'(1) = 1$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <p>La recta $L$ es la normal al gráfico de $f$ en $\\text{P}$.</p>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;<strong>Halle</strong> la ecuación de $L$ en la forma $y = ax + b$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <p>La recta $L$ corta al gráfico de $f$ en otro punto $\\text{Q}$, tal y como se muestra en la siguiente figura.</p>
      <div class="figura-nota">la figura no está dibujada a escala</div>
      <div class="figura-box">
        <svg width="220" height="145" viewBox="0 0 220 145" xmlns="http://www.w3.org/2000/svg">
          <line x1="25" y1="115" x2="195" y2="115" stroke="#111" stroke-width="1.2" />
          <polyline points="189,111 196,115 189,119" fill="none" stroke="#111" stroke-width="1.2" />
          <line x1="100" y1="138" x2="100" y2="14" stroke="#111" stroke-width="1.2" />
          <polyline points="96,20 100,13 104,20" fill="none" stroke="#111" stroke-width="1.2" />
          <path d="M 55 18 Q 115 228, 175 18" fill="none" stroke="#111" stroke-width="1.6" />
          <!-- Normal line L through P(130, 115) and Q(75, 77) -->
          <line x1="28" y1="45" x2="158" y2="134" stroke="#111" stroke-width="1.3" />
          <text x="198" y="120" font-family="Georgia, serif" font-style="italic" font-size="12" fill="#111">x</text>
          <text x="88" y="18" font-family="Georgia, serif" font-style="italic" font-size="12" fill="#111">y</text>
          <text x="160" y="55" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#111">f</text>
          <text x="42" y="52" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#111">L</text>
          <text x="64" y="92" font-family="Georgia, serif" font-size="13" fill="#111">Q</text>
          <text x="128" y="130" font-family="Georgia, serif" font-size="13" fill="#111">P</text>
        </svg>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) &nbsp;<strong>Halle</strong> la coordenada $x$ de $\\text{Q}$.</div>
        <div class="inciso-puntos">[4]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(d) &nbsp;<strong>Halle</strong> el área de la región delimitada por el gráfico de $f$ y la recta $L$.</div>
        <div class="inciso-puntos">[6]</div>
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
