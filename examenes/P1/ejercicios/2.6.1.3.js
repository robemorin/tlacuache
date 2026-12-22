import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.6. Logaritmos",
    seccion: "2.6.1. Resolución de ecuaciones exponenciales simples",
    titulo: "Entropía de contraseñas y escala logarítmica",
    tipo: 1,
    puntos: 7,
    traza: "2023MAYAISL01-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La «entropía de una contraseña» es una medida de la previsibilidad de una contraseña informática. Cuanto mayor es la entropía, más difícil es adivinar la contraseña.</p>
      <p>La relación entre la entropía de la contraseña, $p$ (medida en bits), y el número de intentos, $G$, necesarios para descifrar la contraseña viene dada por $0.301p = \\log_{10} G$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> el valor de $p$ para una contraseña que requiere $5000$ intentos para descifrarse.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> $G$ en función de $p$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el número de intentos necesarios para descifrar una contraseña que tiene una entropía de $28\\text{ bits}$. <strong>Escriba</strong> su respuesta en la forma $a \\times 10^k$, donde $1 \\le a < 10$, $k \\in \\mathbb{Z}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Hay un punto en la gráfica de la función $G(p)$ con coordenadas $(0, 1)$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Explique</strong> qué significan estos valores de coordenadas en el contexto de las contraseñas informáticas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $0.301p = \\log_{10} 5000 \\Rightarrow p = 12.3\\text{ bits} \\quad (12.2889\\dots)$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $G = 10^{0.301p}$ (o $G = 2^p$)</span><span style="font-weight:700; white-space:nowrap;">A1 [1]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $G = 10^{0.301 \\times 28} = 2.68 \\times 10^8 \\quad (2.67916\\dots \\times 10^8)$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) Si una contraseña tiene una entropía de $0\\text{ bits}$, puede adivinarse en $1$ intento (la contraseña es conocida).</span><span style="font-weight:700; white-space:nowrap;">R1 [1]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
