import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Correlación lineal y recta de regresión en enfriamiento",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYMSL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> Jim calentó un líquido hasta que hirvió. Midió la temperatura del líquido mientras se enfriaba. La siguiente tabla muestra su temperatura, $d$ grados Celsius, $t$ minutos después de hervir.</p>
      <table class="datos">
        <tr>
          <th>$t$ (min)</th><td>$0$</td><td>$4$</td><td>$8$</td><td>$12$</td><td>$16$</td><td>$20$</td>
        </tr>
        <tr>
          <th>$d$ ($^\\circ\\text{C}$)</th><td>$105$</td><td>$98.4$</td><td>$85.4$</td><td>$74.8$</td><td>$68.7$</td><td>$62.1$</td>
        </tr>
      </table>
      <div class="inciso">
        <div class="inciso-texto">
          (a)
          <div class="subincisos">
            <div>(i) <strong>Escriba</strong> la variable independiente.</div>
            <div>(ii) <strong>Escriba</strong> la temperatura de ebullición del líquido.</div>
          </div>
        </div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <p>Jim cree que la relación entre $d$ y $t$ puede modelarse mediante una ecuación de regresión lineal.</p>
      <div class="inciso">
        <div class="inciso-texto">(b) Jim describe la correlación como <strong>muy fuerte</strong>. Rodee con un círculo el valor siguiente que mejor representa el coeficiente de correlación.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="opciones-box">
        <span>$0.992$</span>
        <span>$0.251$</span>
        <span>$0$</span>
        <span>$-0.251$</span>
        <span>$-0.992$</span>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) El modelo de Jim es $d = -2.24t + 105$, para $0 \\le t \\le 20$. Utilice su modelo para predecir la disminución de temperatura en cualquier intervalo de $2$ minutos.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="7" color="gray" alto="26"></tlacuache-renglon>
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
