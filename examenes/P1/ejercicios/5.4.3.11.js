import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.3. Área bajo la curva",
    titulo: "Análisis gráfico de f', extremos, inflexión y área bajo curva",
    tipo: 1,
    puntos: 14,
    traza: "2021NOVAASL01-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 14]</span>
      </div>

      <p><strong>${i}.</strong> 
        Considere una función $f$ cuyo dominio es $a < x < b$. La siguiente figura muestra el gráfico de $f'$, la derivada de $f$.
      </p>

      <div class="figura-box">
        <svg width="440" height="270" viewBox="0 0 440 270" xmlns="http://www.w3.org/2000/svg" aria-label="Gráfico de la derivada f'(x)">
          <!-- Ejes -->
          <line x1="25" y1="145" x2="415" y2="145" stroke="#111" stroke-width="1.2"/>
          <polyline points="408,140 416,145 408,150" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="245" y1="260" x2="245" y2="15" stroke="#111" stroke-width="1.2"/>
          <polyline points="240,22 245,14 250,22" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="403" y="138" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>
          <text x="252" y="25" font-family="Georgia, serif" font-style="italic" font-size="14">y</text>
          <text x="235" y="160" font-family="Georgia, serif" font-size="13">0</text>

          <!-- Marcas en el eje x: a, p, q, r, t, b -->
          <!-- a=75, p=92, q=140, 0=245, r=275, t=318, b=355 -->
          <line x1="75" y1="141" x2="75" y2="149" stroke="#111" stroke-width="1.2"/>
          <text x="71" y="162" font-family="Georgia, serif" font-style="italic" font-size="13">a</text>

          <text x="95" y="162" font-family="Georgia, serif" font-style="italic" font-size="13">p</text>

          <line x1="140" y1="145" x2="140" y2="28" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <text x="136" y="162" font-family="Georgia, serif" font-style="italic" font-size="13">q</text>

          <line x1="275" y1="141" x2="275" y2="149" stroke="#111" stroke-width="1.2"/>
          <text x="272" y="136" font-family="Georgia, serif" font-style="italic" font-size="13">r</text>

          <circle cx="318" cy="145" r="2.5" fill="#111"/>
          <text x="315" y="136" font-family="Georgia, serif" font-style="italic" font-size="13">t</text>

          <line x1="355" y1="141" x2="355" y2="149" stroke="#111" stroke-width="1.2"/>
          <text x="352" y="136" font-family="Georgia, serif" font-style="italic" font-size="13">b</text>

          <!-- Curva de f'(x):
               Viene desde abajo cerca de x=80, cruza eje x en p=92, sube a máximo local en (q=140, y=28),
               baja cruzando (0=245, 145), mínimo local en (r=275, 158), sube y es tangente al eje x en (t=318, 145),
               baja hacia (b=355, 195). -->
          <path d="M 78 258
                   C 84 210, 88 170, 92 145
                   C 100 95, 118 28, 140 28
                   C 170 28, 212 115, 245 145
                   C 256 155, 265 158, 275 158
                   C 292 158, 305 145, 318 145
                   C 332 145, 344 162, 355 192"
                fill="none" stroke="#111" stroke-width="1.8"/>

          <text x="188" y="64" font-family="Georgia, serif" font-style="italic" font-size="14">f&apos;</text>
        </svg>
      </div>

      <p>
        El gráfico de $f'$ (la derivada de $f$) corta al eje $x$ en $x = p$, $x = 0$ y $x = t$. Tiene máximos locales en $x = q$ y $x = t$ y un mínimo local en $x = r$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(a)</span><strong>Halle</strong> todos los valores de $x$ para los cuales el gráfico de $f$ es creciente. <strong>Justifique</strong> su respuesta.
        </div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(b)</span><strong>Halle</strong> el valor de $x$ para el cual el gráfico de $f$ tiene un máximo local.
        </div>
        <span class="puntos">[1]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(c)</span>
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(i)</span><strong>Halle</strong> el valor de $x$ para el cual el gráfico de $f$ tiene un mínimo local. <strong>Justifique</strong> su respuesta.
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(ii)</span><strong>Halle</strong> los valores de $x$ para los cuales el gráfico de $f$ tiene un punto de inflexión. <strong>Justifique</strong> su respuesta.
        </div>
        <span class="puntos">[5]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(d)</span>El área total de la región delimitada por el gráfico de $f'$ (la derivada de $f$) y el eje $x$ es igual a $20$.<br>
          Sabiendo que $f(p) + f(t) = 4$, <strong>halle</strong> el valor de $f(0)$.
        </div>
        <span class="puntos">[6]</span>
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
