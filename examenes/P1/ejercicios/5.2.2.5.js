import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.2. La derivada como gradiente y tasa de cambio instantánea",
    titulo: "Pendiente y perfil de una colina a partir de su derivada",
    tipo: 1,
    puntos: 5,
    traza: "2021NOVAIHL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Juri esquía desde la cima de una colina hasta un punto final que se encuentra al pie de la colina. Toma la ruta más corta, dirigiéndose directamente al punto final ($\\text{F}$).</p>
      <p>Sea $h(x)$ la altura de la colina respecto a $\\text{F}$ a una distancia horizontal $x$ del punto de salida, situado en la cima de la colina.</p>
      <p>El gráfico de la <strong>derivada</strong> de $h(x)$ se muestra a continuación. Este gráfico de $h'(x)$ tiene máximos y mínimos locales para $x$ igual a $a$, $c$ y $e$. El gráfico de $h'(x)$ corta al eje $x$ cuando $x$ es igual a $b$, $d$ y $f$.</p>
      <div class="figura-box">
        <svg width="440" height="145" viewBox="0 0 440 145" xmlns="http://www.w3.org/2000/svg">
          <!-- Ejes -->
          <line x1="45" y1="68" x2="420" y2="68" stroke="#111" stroke-width="1.2"/>
          <polyline points="413,64 420,68 413,72" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="45" y1="130" x2="45" y2="15" stroke="#111" stroke-width="1.2"/>
          <polyline points="41,22 45,15 49,22" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="424" y="73" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="20" y="18" font-family="Georgia, serif" font-style="italic" font-size="13">h'(x)</text>
          <text x="34" y="72" font-family="Georgia, serif" font-size="12">0</text>
          <!-- Curva h'(x): pasa por (45,68), min en a(135,122), cero en b(225,68), max en c(260,42), cero en d(290,68), min en e(335,112), cero en f(385,68) -->
          <path d="M 45 68 C 80 105, 110 122, 135 122 C 168 122, 200 95, 225 68 C 238 54, 248 42, 260 42 C 272 42, 281 54, 290 68 C 304 92, 320 112, 335 112 C 355 112, 370 86, 385 68" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Líneas verticales discontinuas para a, c, e -->
          <line x1="135" y1="68" x2="135" y2="122" stroke="#555" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="260" y1="42" x2="260" y2="68" stroke="#555" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="335" y1="68" x2="335" y2="112" stroke="#555" stroke-width="1" stroke-dasharray="4,3"/>
          <!-- Etiquetas a, b, c, d, e, f -->
          <text x="135" y="81" font-family="Georgia, serif" font-style="italic" font-size="13" text-anchor="middle">a</text>
          <text x="218" y="61" font-family="Georgia, serif" font-style="italic" font-size="13" text-anchor="middle">b</text>
          <text x="260" y="81" font-family="Georgia, serif" font-style="italic" font-size="13" text-anchor="middle">c</text>
          <text x="296" y="61" font-family="Georgia, serif" font-style="italic" font-size="13" text-anchor="middle">d</text>
          <text x="335" y="81" font-family="Georgia, serif" font-style="italic" font-size="13" text-anchor="middle">e</text>
          <text x="385" y="61" font-family="Georgia, serif" font-style="italic" font-size="13" text-anchor="middle">f</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Identifique</strong> la coordenada $x$ del punto en el cual $|h'(x)|$ alcanza su valor máximo.</div>
          <div class="subapartado">(ii) <strong>Interprete</strong> este punto en el contexto de la pregunta.</div>
        </div>
        <div class="apartado-puntos">[2]</div>
      </div>

      <div class="respuesta-pagina-aparte">
        <p>Juri sale desde una altura de $60$ metros y acaba en $\\text{F}$, donde $x = f$.</p>
        <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
          <div class="apartado-texto" style="flex:1;">(b) <strong>Dibuje aproximadamente</strong> un posible diagrama de la colina en los siguientes ejes de coordenadas.</div>
          <div class="apartado-puntos">[3]</div>
        </div>
        <div class="figura-box" style="border:1px solid #333; padding:10px;">
          <svg width="440" height="215" viewBox="0 0 440 215" xmlns="http://www.w3.org/2000/svg">
            <!-- Ejes -->
            <line x1="40" y1="185" x2="420" y2="185" stroke="#111" stroke-width="1.2"/>
            <polyline points="413,181 420,185 413,189" fill="none" stroke="#111" stroke-width="1.2"/>
            <line x1="45" y1="190" x2="45" y2="18" stroke="#111" stroke-width="1.2"/>
            <polyline points="41,25 45,18 49,25" fill="none" stroke="#111" stroke-width="1.2"/>
            <text x="424" y="190" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
            <text x="20" y="20" font-family="Georgia, serif" font-style="italic" font-size="13">h(x)</text>
            <text x="34" y="198" font-family="Georgia, serif" font-size="12">0</text>
            <!-- Marcas eje y: 20, 40, 60, 80 -->
            <line x1="40" y1="149" x2="45" y2="149" stroke="#111"/><text x="36" y="153" font-family="Georgia, serif" font-size="12" text-anchor="end">20</text>
            <line x1="40" y1="113" x2="45" y2="113" stroke="#111"/><text x="36" y="117" font-family="Georgia, serif" font-size="12" text-anchor="end">40</text>
            <line x1="40" y1="77" x2="45" y2="77" stroke="#111"/><text x="36" y="81" font-family="Georgia, serif" font-size="12" text-anchor="end">60</text>
            <line x1="40" y1="41" x2="45" y2="41" stroke="#111"/><text x="36" y="45" font-family="Georgia, serif" font-size="12" text-anchor="end">80</text>
            <!-- Marcas eje x: a, b, c, d, e, f -->
            <line x1="135" y1="181" x2="135" y2="185" stroke="#111"/><text x="135" y="201" font-family="Georgia, serif" font-style="italic" font-size="13" text-anchor="middle">a</text>
            <line x1="225" y1="181" x2="225" y2="185" stroke="#111"/><text x="225" y="201" font-family="Georgia, serif" font-style="italic" font-size="13" text-anchor="middle">b</text>
            <line x1="260" y1="181" x2="260" y2="185" stroke="#111"/><text x="260" y="201" font-family="Georgia, serif" font-style="italic" font-size="13" text-anchor="middle">c</text>
            <line x1="290" y1="181" x2="290" y2="185" stroke="#111"/><text x="290" y="201" font-family="Georgia, serif" font-style="italic" font-size="13" text-anchor="middle">d</text>
            <line x1="335" y1="181" x2="335" y2="185" stroke="#111"/><text x="335" y="201" font-family="Georgia, serif" font-style="italic" font-size="13" text-anchor="middle">e</text>
            <line x1="385" y1="181" x2="385" y2="185" stroke="#111"/><text x="385" y="201" font-family="Georgia, serif" font-style="italic" font-size="13" text-anchor="middle">f</text>
          </svg>
        </div>
        <div class="respuesta-box">
          <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
