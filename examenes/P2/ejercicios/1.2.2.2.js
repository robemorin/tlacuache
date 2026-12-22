import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Serie geométrica en problema de caminata",
    tipo: 1,
    puntos: 7,
    traza: "2015MAYMSL02-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Ramiro camina al trabajo cada mañana. Durante el primer minuto camina $80$ metros. En cada minuto siguiente camina el $90\\%$ de la distancia caminada durante el minuto anterior. La distancia entre su casa y el trabajo es de $660$ metros. Ramiro sale de su casa a las 08:00 y tiene que estar en el trabajo a las 08:15.</p>
    <div class="inciso">
      <div class="inciso-texto"><strong>Explique</strong> por qué no llegará al trabajo a tiempo.</div>
      <div class="inciso-puntos">[7]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="15" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Progresión geométrica con $u_1 = 80$ y $r = 0.9$; suma $S_n = 80\\left(\\frac{1 - 0.9^n}{1 - 0.9}\\right)$</span><span style="font-weight:700; white-space:nowrap;">(M1) (M1) (A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span><em>Método 1:</em> $80\\left(\\frac{1 - 0.9^n}{0.1}\\right) = 660 \\Rightarrow n = 16.54$; como $n &gt; 15$, llegará tarde.</span><span style="font-weight:700; white-space:nowrap;">(A1) (M1) A1 R1 AG</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span><em>Método 2:</em> En $15$ minutos camina $S_{15} = 80\\left(\\frac{1 - 0.9^{15}}{0.1}\\right) = 635.287\\text{ m}$; como $635.3 &lt; 660$, no llegará a tiempo.</span><span style="font-weight:700; white-space:nowrap;">[Total: 7]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
