import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización del beneficio de una cafetería con derivadas",
    tipo: 1,
    puntos: 15,
    traza: "2022MAYAISL02-TZ2-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Una cafetería prepara $x$ litros de café cada mañana. El beneficio de la cafetería cada mañana, $C$, medido en dólares, se modela mediante la siguiente ecuación
      </p>
      <p style="text-align:center;">
        $$C = \\frac{x}{10}\\left(k^2 - \\frac{3}{100}x^2\\right)$$
      </p>
      <p>donde $k$ es una constante positiva.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> una expresión para $\\dfrac{\\text{d}C}{\\text{d}x}$ en función de $k$ y $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>A partir de lo anterior, halle</strong> el valor máximo de $C$ en función de $k$. Dé su respuesta en la forma $pk^3$, donde $p$ es una constante.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>El gerente de la cafetería sabe que la cafetería obtiene un beneficio de $\\$426$ cuando se preparan $20$ litros de café en una mañana.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) (i) <strong>Halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) Utilice el modelo para <strong>hallar</strong> cuánto café debe preparar la cafetería cada mañana para maximizar su beneficio.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Dibuje aproximadamente</strong> el gráfico de $C$ en función de $x$, rotulando el punto máximo y los puntos de corte con el eje $x$ con sus coordenadas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El gerente de la cafetería desea atender a tantos clientes como sea posible.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Determine</strong> la cantidad máxima de café que la cafetería puede preparar sin que esto resulte en una pérdida de dinero durante la mañana.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
