import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, independencia y condicionada",
    tipo: 1,
    puntos: 15,
    traza: "2017MAYMSL02-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> 
        Una variable aleatoria $X$ sigue una distribución normal con media $\\mu$. En la siguiente figura, la región sombreada entre $9$ y $\\mu$ representa el $30\\%$ de la distribución.
      </p>
      <div class="figura-box">
        <svg width="380" height="175" viewBox="0 0 380 175" xmlns="http://www.w3.org/2000/svg">
          <!-- Shaded region from x=132 (z=-0.84) to x=190 (mean) -->
          <path d="M 132 145 L 132 61 C 148 39, 168 22, 190 22 L 190 145 Z" fill="#cbd5e1" stroke="none" />
          <!-- Normal curve -->
          <path d="M 20 143 C 60 140, 88 122, 115 84 C 138 51, 162 22, 190 22 C 218 22, 242 51, 265 84 C 292 122, 320 140, 360 143" fill="none" stroke="#111" stroke-width="1.6" />
          <!-- Baseline -->
          <line x1="15" y1="145" x2="365" y2="145" stroke="#111" stroke-width="1.2" />
          <!-- Vertical boundaries -->
          <line x1="132" y1="61" x2="132" y2="145" stroke="#111" stroke-width="1.2" />
          <line x1="190" y1="22" x2="190" y2="145" stroke="#111" stroke-width="1.2" />
          <!-- Labels -->
          <text x="128" y="164" font-family="Georgia, serif" font-size="14" fill="#111">9</text>
          <text x="185" y="164" font-family="Georgia, serif" font-style="italic" font-size="15" fill="#111">&#956;</text>
        </svg>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;<strong>Halle</strong> $P(X < 9)$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <p>La desviación típica de $X$ es $2.1$.</p>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;<strong>Halle</strong> el valor de $\\mu$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <p>
        La variable aleatoria $Y$ sigue una distribución normal con media $\\lambda$ y desviación típica $3.5$. Los sucesos $X > 9$ e $Y > 9$ son independientes, y $P((X > 9) \\cap (Y > 9)) = 0.4$.
      </p>
      <div class="inciso">
        <div class="inciso-texto">(c) &nbsp;<strong>Halle</strong> $\\lambda$.</div>
        <div class="inciso-puntos">[5]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(d) &nbsp;Dado que $Y > 9$, <strong>halle</strong> $P(Y < 13)$.</div>
        <div class="inciso-puntos">[5]</div>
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
