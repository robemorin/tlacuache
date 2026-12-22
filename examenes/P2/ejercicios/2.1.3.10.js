import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Gráfica con calculadora y ecuación de función trigonométrica",
    tipo: 1,
    puntos: 6,
    traza: "2008MAYMSL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = 4\\tan^2 x - 4\\sin x$, para $-\\dfrac{\\pi}{3} \\le x \\le \\dfrac{\\pi}{3}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) En la siguiente cuadrícula, <strong>dibuje aproximadamente</strong> el gráfico de $y = f(x)$.</div>
        <span class="puntaje">[3]</span>
      </div>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="320" height="260" viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
          <!-- Cuadrícula vertical: 6 divisiones (3 a cada lado del eje y en x=160) -->
          <g stroke="#cbd5e1" stroke-width="1">
            <line x1="40" y1="15" x2="40" y2="245"/>
            <line x1="80" y1="15" x2="80" y2="245"/>
            <line x1="120" y1="15" x2="120" y2="245"/>
            <line x1="200" y1="15" x2="200" y2="245"/>
            <line x1="240" y1="15" x2="240" y2="245"/>
            <line x1="280" y1="15" x2="280" y2="245"/>
            <!-- Cuadrícula horizontal: y = 15, 10, 5, 0, -5 -->
            <line x1="20" y1="35" x2="300" y2="35"/>
            <line x1="20" y1="85" x2="300" y2="85"/>
            <line x1="20" y1="135" x2="300" y2="135"/>
            <line x1="20" y1="235" x2="300" y2="235"/>
          </g>
          <!-- Ejes -->
          <line x1="20" y1="185" x2="300" y2="185" stroke="#111" stroke-width="1.5"/>
          <polygon points="300,185 293,181 293,189" fill="#111"/>
          <line x1="160" y1="245" x2="160" y2="15" stroke="#111" stroke-width="1.5"/>
          <polygon points="160,15 156,22 164,22" fill="#111"/>
          <!-- Marcas en eje y (cada 1 unidad = 10px) -->
          <g stroke="#111" stroke-width="1.1">
            <line x1="156" y1="35" x2="164" y2="35"/>
            <line x1="156" y1="85" x2="164" y2="85"/>
            <line x1="156" y1="135" x2="164" y2="135"/>
            <line x1="156" y1="235" x2="164" y2="235"/>
            <!-- Marcas en eje x -->
            <line x1="40" y1="181" x2="40" y2="189"/>
            <line x1="280" y1="181" x2="280" y2="189"/>
          </g>
          <!-- Etiquetas -->
          <text x="303" y="189" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="146" y="20" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
          <text x="148" y="198" font-family="Georgia, serif" font-size="12">0</text>
          <text x="138" y="39" font-family="Georgia, serif" font-size="12">15</text>
          <text x="138" y="89" font-family="Georgia, serif" font-size="12">10</text>
          <text x="145" y="139" font-family="Georgia, serif" font-size="12">5</text>
          <text x="137" y="239" font-family="Georgia, serif" font-size="12">−5</text>
          <!-- -π/3 y π/3 -->
          <text x="27" y="204" font-family="Georgia, serif" font-size="12">−π</text>
          <line x1="34" y1="207" x2="46" y2="207" stroke="#111" stroke-width="0.9"/>
          <text x="37" y="219" font-family="Georgia, serif" font-size="12">3</text>
          <text x="276" y="204" font-family="Georgia, serif" font-size="12">π</text>
          <line x1="274" y1="207" x2="286" y2="207" stroke="#111" stroke-width="0.9"/>
          <text x="276" y="219" font-family="Georgia, serif" font-size="12">3</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Resuelva</strong> la ecuación $f(x) = 1$.</div>
        <span class="puntaje">[3]</span>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="9" color="gray" alto="26"></tlacuache-renglon>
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
