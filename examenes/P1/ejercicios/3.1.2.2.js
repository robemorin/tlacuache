import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.1. Geometría de sólidos (3D)",
    seccion: "3.1.2. Volumen de cuerpos compuestos (prismas, pirámides, cilindros, conos, esferas)",
    titulo: "Volumen y área superficial de helado en cono",
    tipo: 1,
    puntos: 5,
    traza: "2023MAYAISL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Ruhi compra una bola de helado con forma de esfera de radio $3.4\\text{ cm}$. El helado se sirve en un cono y se puede suponer que $\\dfrac{1}{5}$ del volumen del helado está dentro del cono. Esto se muestra en el siguiente diagrama.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="200" height="230" viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg">
          <!-- Cono -->
          <polygon points="56,92 144,92 100,218" fill="#e2e8f0" stroke="black" stroke-width="1.3"/>
          <!-- Esfera -->
          <circle cx="100" cy="65" r="46" fill="#ffffff" stroke="black" stroke-width="1.3"/>
          <!-- Ecuador de la esfera -->
          <ellipse cx="100" cy="65" rx="46" ry="11" fill="none" stroke="black" stroke-width="1" stroke-dasharray="4,3"/>
          <!-- Borde del cono -->
          <path d="M 56 92 A 44 10 0 0 0 144 92" fill="none" stroke="black" stroke-width="1.3"/>
          <path d="M 56 92 A 44 10 0 0 1 144 92" fill="none" stroke="black" stroke-width="1" stroke-dasharray="4,3"/>
          <!-- Radio 3.4 -->
          <circle cx="100" cy="65" r="2.2" fill="black"/>
          <line x1="100" y1="65" x2="146" y2="65" stroke="black" stroke-width="1.2"/>
          <text x="122" y="61" font-family="Georgia, serif" font-size="12" text-anchor="middle">3.4</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> el volumen de helado que no está dentro del cono.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>El cono tiene una generatriz de $11\\text{ cm}$ y un radio de $3\\text{ cm}$. El exterior del cono está cubierto con chocolate.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el área de la superficie del cono que está cubierta con chocolate. Dé su respuesta aproximada al $\\text{cm}^2$ más cercano.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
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
