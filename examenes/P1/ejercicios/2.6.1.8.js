import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.6. Logaritmos",
    seccion: "2.6.1. Resolución de ecuaciones exponenciales simples",
    titulo: "Propiedades algebraicas de logaritmos naturales",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYMSL01-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-tag">2016MAYMSL01-TZ2-03</span>
      </div>

      <p><strong>${i}.</strong> Sean $x = \\ln 3$ e $y = \\ln 5$. <strong>Escriba</strong> las siguientes expresiones en función de $x$ e $y$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) $\\ln\\left(\\dfrac{5}{3}\\right)$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) $\\ln 45$.</div>
        <div class="inciso-puntos">[4]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
