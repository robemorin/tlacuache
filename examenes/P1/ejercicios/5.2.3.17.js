import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.3. Rectas tangentes y normales",
    titulo: "Parábola: vértice, recta normal e intersección",
    tipo: 1,
    puntos: 17,
    traza: "2023MAYAASL01-TZ2-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner" style="margin-top:0;">Sección B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> 
        Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto (hojas aparte). Empiece una página nueva para cada respuesta.
      </p>

      <span class="puntuacion-max">[Puntuación máxima: 17]</span>
      </div>

      <p>La siguiente figura muestra parte del gráfico de una función cuadrática $f$. El vértice de la parábola es $(-2, -5)$ y el punto de corte con el eje $y$ es el punto $\\text{P}$.</p>

      <div class="figura-box">
        <tlacuache-ejes width="360" height="240" x-min="-10" x-max="5" y-min="-7" y-max="8"
            x-step="2" y-step="2" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="0.25*(x + 2)^2 - 5" color="black" stroke-width="2" x-min="-9.2" x-max="5"></tlacuache-plot>
          <tlacuache-plot fn="-x - 4" color="gray" stroke-width="1.5" x-min="-10" x-max="2"></tlacuache-plot>
          <tlacuache-plot points="-2,-5; 0,-4; -8,4" point-style="dot" color="black" size="3"></tlacuache-plot>
        </tlacuache-ejes>
        <div style="font-size:0.85rem; margin-top:4px;"><em>Nota:</em> La recta $L$ (en gris) es normal al gráfico de $f$ en $\\text{P}(0, -4)$ y lo corta nuevamente en $\\text{Q}$.</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Escriba</strong> la ecuación del eje de simetría.</div>
        <div class="puntos">[1]</div>
      </div>

      <p>La función se puede escribir en la forma $f(x) = \\dfrac{1}{4}(x - h)^2 + k$, donde $h, k \\in \\mathbb{Z}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Escriba</strong> los valores de $h$ y de $k$.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span><strong>Halle</strong> la coordenada $y$ de $\\text{P}$.</div>
        <div class="puntos">[2]</div>
      </div>

      <p>La recta $L$ es normal al gráfico de $f$ en el punto $\\text{P}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span><strong>Halle</strong> la ecuación de la recta $L$, en la forma $y = ax + b$.</div>
        <div class="puntos">[4]</div>
      </div>

      <p>La recta $L$ corta al gráfico de $f$ en un segundo punto, $\\text{Q}$, tal como se muestra arriba.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(e)</span><strong>Calcule</strong> la distancia entre $\\text{P}$ y $\\text{Q}$.</div>
        <div class="puntos">[8]</div>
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
