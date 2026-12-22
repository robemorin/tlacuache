import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.6. Logaritmos",
    seccion: "2.6.1. Resolución de ecuaciones exponenciales simples",
    titulo: "Propiedades de logaritmos, gráfica y función inversa",
    tipo: 1,
    puntos: 16,
    traza: "2011MAYMSL02-TZ1-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = \\log_3 \\dfrac{x}{2} + \\log_3 16 - \\log_3 4$, para $x > 0$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Muestre que</strong> $f(x) = \\log_3 2x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $f(0.5)$ y de $f(4.5)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>La función $f$ también se puede escribir en la forma $f(x) = \\dfrac{\\ln ax}{\\ln b}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c)
          <div class="subapartado">(i) <strong>Escriba</strong> el valor de $a$ y de $b$.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior</strong>, en papel milimetrado, <strong>dibuje aproximadamente</strong> el gráfico de $f$, para $-5 \\le x \\le 5$, $-5 \\le y \\le 5$, utilizando una escala de $1\\text{ cm}$ por $1$ unidad en cada eje.</div>
          <div class="subapartado">(iii) <strong>Escriba</strong> la ecuación de la asíntota.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> el valor de $f^{-1}(0)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <p>El punto A pertenece al gráfico de $f$. En A, $x = 4.5$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) En su diagrama, <strong>dibuje aproximadamente</strong> el gráfico de $f^{-1}$, indicando claramente la imagen del punto A.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
