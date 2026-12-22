import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.3. Intersecciones y raíces",
    titulo: "Intersecciones, raíces y gráfica de función cuadrática",
    tipo: 1,
    puntos: 7,
    traza: "2014NOVMSL01-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = x^2 + x - 6$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Escriba</strong> la intersección con el eje $y$ del gráfico de $f$.</div>
      <div class="inciso-puntos">[1]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Resuelva</strong> $f(x) = 0$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
    </div>

    <div class="respuesta-pagina-aparte">
      <div class="inciso">
        <div class="inciso-texto">(c) En la siguiente cuadrícula, <strong>dibuje aproximadamente</strong> el gráfico de $f$, para $-4 \\le x \\le 3$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="figura">
        <tlacuache-ejes width="360" height="420" x-min="-5" x-max="4" y-min="-7" y-max="6"
            x-step="1" y-step="1" x-label="x" y-label="y" grid="major" aspect-ratio="equal">
        </tlacuache-ejes>
      </div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $-6$ (aceptar $(0, -6)$ o $y = -6$)</span><span style="font-weight:700; white-space:nowrap;">A1 N1 [1]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Intento válido de resolver: $(x - 2)(x + 3) = 0$</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$x = 2$, $x = -3$</span><span style="font-weight:700; white-space:nowrap;">A1A1 N3 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Parábola cóncava hacia arriba con: intersección en $y = -6$ y vértice en $x = -\\frac{1}{2}$ debajo de $y = -6$ (A1); intersecciones con el eje $x$ en $(-3,0)$ y $(2,0)$ (A1); extremos en $(-4, 6)$ y $(3, 6)$ (A1)</span><span style="font-weight:700; white-space:nowrap;">A1A1A1 N3 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
