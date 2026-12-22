import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.3. Área bajo la curva",
    titulo: "Área de una presa: regla del trapecio e integral definida",
    tipo: 1,
    puntos: 9,
    traza: "2023MAYAISL01-TZ2-13"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un ingeniero desea calcular el área de la sección transversal de una presa. La sección transversal de la presa se puede modelar mediante una curva y dos segmentos de recta, como se muestra en el siguiente diagrama, donde las distancias se miden en metros.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="420" height="290" x-min="0" x-max="6" y-min="0" y-max="50" x-step="1" y-step="10" x-label="x" y-label="y" grid="both">
          <tlacuache-plot fn="x^3 + 4*x + 3" x-min="0" x-max="3" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot fn="42" x-min="3" x-max="4" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot fn="-21*x + 126" x-min="4" x-max="6" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <p>La curva se modela mediante una función $f(x)$. La siguiente tabla muestra valores de $f(x)$ para diferentes valores de $x$ en el intervalo $0 \\le x \\le 3$.</p>
      <table class="ib-table">
        <tr>
          <th>$x$</th><td>$0$</td><td>$0.5$</td><td>$1$</td><td>$1.5$</td><td>$2$</td><td>$2.5$</td><td>$3$</td>
        </tr>
        <tr>
          <th>$y = f(x)$</th><td>$3$</td><td>$5.13$</td><td>$8$</td><td>$12.4$</td><td>$19$</td><td>$28.6$</td><td>$42$</td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> una estimación del área en el intervalo $0 \\le x \\le 3$ utilizando la regla del trapecio con tres intervalos iguales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Se sabe que $f'(x) = 3x^2 + 4$ en el dominio $0 < x < 3$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> una expresión para $f(x)$, en el dominio $0 < x < 3$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>A partir de lo anterior</strong>, <strong>halle</strong> el área real de <strong>toda</strong> la sección transversal.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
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
