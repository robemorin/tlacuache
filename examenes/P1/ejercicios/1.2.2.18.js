import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Progresión geométrica infinita en juego de dados",
    tipo: 1,
    puntos: 15,
    traza: "2015MAYMSL01-TZ1-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Ann y Bob juegan un juego en el que cada uno tiene un dado de ocho caras. El dado de Ann tiene tres caras verdes y cinco rojas; el dado de Bob tiene cuatro caras verdes y cuatro rojas. Se turnan para lanzar su propio dado y observan el color que queda arriba. El primer jugador en obtener verde gana. Ann lanza primero. A continuación se muestra parte de un diagrama de árbol del juego.</p>

    <div class="figura">
      <svg width="500" height="190" viewBox="0 0 500 190" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Encabezados -->
        <text x="10" y="16" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold">1.er tiro Ann</text>
        <text x="105" y="16" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold">1.er tiro Bob</text>
        <text x="200" y="16" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold">2.º tiro Ann</text>
        <text x="295" y="16" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold">2.º tiro Bob</text>
        <text x="395" y="16" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold">3.er tiro Ann</text>
        <line x1="10" y1="22" x2="485" y2="22" stroke="#333" stroke-width="1"/>
        <!-- Ramas 1.er tiro Ann -->
        <line x1="15" y1="65" x2="62" y2="48" stroke="#111" stroke-width="1.2"/>
        <line x1="15" y1="65" x2="62" y2="82" stroke="#111" stroke-width="1.2"/>
        <text x="66" y="47" font-family="Arial, sans-serif" font-size="10">Ann gana</text>
        <text x="66" y="85" font-family="Arial, sans-serif" font-size="10">Ann pierde</text>
        <!-- Ramas 1.er tiro Bob -->
        <line x1="122" y1="82" x2="165" y2="65" stroke="#111" stroke-width="1.2"/>
        <line x1="122" y1="82" x2="165" y2="100" stroke="#111" stroke-width="1.2"/>
        <text x="169" y="65" font-family="Arial, sans-serif" font-size="10">Bob gana</text>
        <text x="169" y="103" font-family="Arial, sans-serif" font-size="10">Bob pierde</text>
        <!-- Ramas 2.º tiro Ann -->
        <line x1="224" y1="100" x2="265" y2="83" stroke="#111" stroke-width="1.2"/>
        <line x1="224" y1="100" x2="265" y2="118" stroke="#111" stroke-width="1.2"/>
        <text x="269" y="83" font-family="Arial, sans-serif" font-size="10">Ann gana</text>
        <text x="269" y="121" font-family="Arial, sans-serif" font-size="10">Ann pierde</text>
        <!-- Ramas 2.º tiro Bob -->
        <line x1="324" y1="118" x2="365" y2="101" stroke="#111" stroke-width="1.2"/>
        <line x1="324" y1="118" x2="365" y2="136" stroke="#111" stroke-width="1.2"/>
        <text x="369" y="101" font-family="Arial, sans-serif" font-size="10">Bob gana</text>
        <text x="369" y="139" font-family="Arial, sans-serif" font-size="10">Bob pierde</text>
        <!-- Ramas 3.er tiro Ann -->
        <line x1="422" y1="136" x2="458" y2="120" stroke="#111" stroke-width="1.2"/>
        <line x1="422" y1="136" x2="458" y2="154" stroke="#111" stroke-width="1.2"/>
        <text x="462" y="120" font-family="Arial, sans-serif" font-size="10">Ann</text>
        <text x="462" y="131" font-family="Arial, sans-serif" font-size="10">gana</text>
        <text x="462" y="154" font-family="Arial, sans-serif" font-size="10">Ann</text>
        <text x="462" y="165" font-family="Arial, sans-serif" font-size="10">pierde</text>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> la probabilidad de que Ann gane en su primer lanzamiento.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) La probabilidad de que Ann gane en su tercer lanzamiento es $\\dfrac{5}{8} \\times \\dfrac{4}{8} \\times p \\times q \\times \\dfrac{3}{8}$. <strong>Escriba</strong> el valor de $p$ y el de $q$.</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(ii) La probabilidad de que Ann gane en su décimo lanzamiento es $\\dfrac{3}{8}r^k$, donde $r \\in \\mathbb{Q}$ y $k \\in \\mathbb{Z}$. <strong>Halle</strong> el valor de $r$ y el de $k$.</div>
      <div class="inciso-puntos">[6]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Halle</strong> la probabilidad de que Ann gane el juego.</div>
      <div class="inciso-puntos">[7]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $\\dfrac{3}{8}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) (i) $p = \\frac{5}{8}, q = \\frac{4}{8}$ (o viceversa)</span><span style="font-weight:700; white-space:nowrap;">A1A1 N2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) Ann y Bob pierden $9$ veces antes del décimo lanzamiento de Ann: $k = 9$, $r = \\frac{5}{8}\\times\\frac{4}{8} = \\frac{20}{64} = \\frac{5}{16}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 (A1) A1 N2 [6]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Suma infinita de progresión geométrica con $u_1 = \\frac{3}{8}$ y $r = \\frac{5}{16}$: $S_\\infty = \\dfrac{3/8}{1 - 5/16} = \\dfrac{3/8}{11/16} = \\dfrac{6}{11}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(M1) A1 A1 A1 (A1) A1 N1 [7]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
