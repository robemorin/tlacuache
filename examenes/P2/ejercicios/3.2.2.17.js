import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Rumbo, ángulos y regla del seno entre tres ciudades",
    tipo: 1,
    puntos: 5,
    traza: "2023MAYAASL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="max-mark">[Puntuación máxima: 5]</span>
    </div>

    <p><strong>${i}.</strong> 
      Las ciudades de Lucknow ($\\text{L}$), Jaipur ($\\text{J}$) y Delhi ($\\text{D}$) se representan en el siguiente diagrama. Lucknow se encuentra $500\\,\\text{km}$ directamente al este de Jaipur, y $\\text{J}\\hat{\\text{L}}\\text{D} = 25^\\circ$.
    </p>

    <div class="diagrama-centro">
      <div class="nota-escala">la figura no está dibujada a escala</div>
      <svg width="380" height="200" viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Flecha Norte -->
        <line x1="80" y1="165" x2="80" y2="25" stroke="#111" stroke-width="1.4"/>
        <polygon points="80,18 76,28 84,28" fill="#111"/>
        <text x="80" y="13" font-family="Arial, sans-serif" font-size="13" text-anchor="middle" fill="#111">Norte</text>

        <!-- Triángulo J, D, L -->
        <!-- J = (80, 165), L = (330, 165), D = (142, 73) -->
        <line x1="80" y1="165" x2="330" y2="165" stroke="#111" stroke-width="1.6"/>
        <line x1="80" y1="165" x2="142" y2="73" stroke="#111" stroke-width="1.6"/>
        <line x1="142" y1="73" x2="330" y2="165" stroke="#111" stroke-width="1.6"/>

        <!-- Puntos -->
        <circle cx="80" cy="165" r="2.8" fill="#111"/>
        <circle cx="142" cy="73" r="2.8" fill="#111"/>
        <circle cx="330" cy="165" r="2.8" fill="#111"/>

        <!-- Arco ángulo 25° en L -->
        <path d="M 282 165 A 48 48 0 0 1 287 144" fill="none" stroke="#111" stroke-width="1.2"/>
        <text x="276" y="159" font-family="Georgia, serif" font-size="13" text-anchor="end" fill="#111">25°</text>

        <!-- Etiquetas -->
        <text x="72" y="177" font-family="Georgia, serif" font-size="14" text-anchor="end" fill="#111">J</text>
        <text x="142" y="64" font-family="Georgia, serif" font-size="14" text-anchor="middle" fill="#111">D</text>
        <text x="336" y="177" font-family="Georgia, serif" font-size="14" text-anchor="start" fill="#111">L</text>
        <text x="205" y="184" font-family="Georgia, serif" font-size="13" text-anchor="middle" fill="#111">500 km</text>
      </svg>
    </div>

    <p>El rumbo de $\\text{D}$ desde $\\text{J}$ es $034^\\circ$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> $\\text{J}\\hat{\\text{D}}\\text{L}$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> la distancia entre Lucknow y Delhi.</div>
      <div class="inciso-puntaje">[3]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="11" color="gray" alto="26"></tlacuache-renglon>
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
