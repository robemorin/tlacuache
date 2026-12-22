import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.3. Prueba Chi-cuadrado de bondad de ajuste",
    titulo: "Diagrama de árbol y prueba Chi-cuadrado (Interruptores)",
    tipo: 1,
    puntos: 12,
    traza: "2024MAYAIHL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un tipo de generador solo funciona si un interruptor específico está operando. El generador tiene un interruptor principal, A, y un interruptor de respaldo, B.</p>
      <p>El fabricante afirma que la probabilidad de que el interruptor A falle dentro del mes siguiente a su instalación es $0.1$ y la probabilidad de que el interruptor B (más económico) falle dentro de un mes es $0.3$. Que un interruptor falle o no es independiente del estado del otro interruptor.</p>
      <p>Si ambos interruptores fallan, el generador debe apagarse para reemplazar los interruptores. Ambos interruptores se reemplazan después de un mes de uso (hayan fallado o no) o cada vez que el generador deba apagarse.</p>
      <p>El siguiente diagrama de árbol muestra las probabilidades de que un interruptor falle dentro del mes posterior a que ambos hayan sido reemplazados, suponiendo que la afirmación del fabricante es correcta.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="360" height="225" viewBox="0 0 360 225" xmlns="http://www.w3.org/2000/svg">
          <text x="95" y="18" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#111">interruptor A</text>
          <text x="215" y="18" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#111">interruptor B</text>
          <!-- Ramas A -->
          <line x1="55" y1="115" x2="145" y2="70" stroke="#111" stroke-width="1.2"/>
          <line x1="55" y1="115" x2="145" y2="160" stroke="#111" stroke-width="1.2"/>
          <text x="82" y="86" font-family="Georgia, serif" font-size="12" fill="#111">0.1</text>
          <text x="88" y="152" font-family="Georgia, serif" font-style="italic" font-size="12" fill="#111">a</text>
          <text x="150" y="74" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#111">falla</text>
          <text x="150" y="164" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#111">no falla</text>
          <!-- Ramas B desde falla -->
          <line x1="185" y1="70" x2="265" y2="40" stroke="#111" stroke-width="1.2"/>
          <line x1="185" y1="70" x2="265" y2="100" stroke="#111" stroke-width="1.2"/>
          <text x="215" y="48" font-family="Georgia, serif" font-style="italic" font-size="12" fill="#111">b</text>
          <text x="215" y="98" font-family="Georgia, serif" font-style="italic" font-size="12" fill="#111">c</text>
          <text x="272" y="44" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#111">falla</text>
          <text x="272" y="104" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#111">no falla</text>
          <!-- Ramas B desde no falla -->
          <line x1="198" y1="160" x2="265" y2="132" stroke="#111" stroke-width="1.2"/>
          <line x1="198" y1="160" x2="265" y2="190" stroke="#111" stroke-width="1.2"/>
          <text x="222" y="140" font-family="Georgia, serif" font-style="italic" font-size="12" fill="#111">b</text>
          <text x="222" y="188" font-family="Georgia, serif" font-style="italic" font-size="12" fill="#111">c</text>
          <text x="272" y="136" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#111">falla</text>
          <text x="272" y="194" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#111">no falla</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> los valores de:</div>
        <div class="pts"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) $a$; &nbsp;&nbsp;&nbsp; (ii) $b$; &nbsp;&nbsp;&nbsp; (iii) $c$.</div>
        <div class="pts">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>A partir de lo anterior</strong>, <strong>halle</strong> la probabilidad de que el generador deba apagarse dentro del mes posterior al reemplazo de los interruptores.</div>
        <div class="pts">[1]</div>
      </div>

      <p>El propietario del generador desconfía de las afirmaciones del fabricante de interruptores, por lo que revisa las últimas $200$ ocasiones en las que se reemplazaron los interruptores. Los registros muestran si no falló ningún interruptor, falló un interruptor o fallaron dos interruptores.</p>
      <p>Los datos recopilados por el propietario se muestran en la siguiente tabla.</p>

      <table class="datos">
        <thead>
          <tr>
            <th>No falla ningún interruptor</th>
            <th>Falla un interruptor</th>
            <th>Fallan dos interruptores</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>$118$</td>
            <td>$72$</td>
            <td>$10$</td>
          </tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) <strong>Realice</strong> una prueba de bondad de ajuste $\\chi^2$ con un nivel de significación del $5\\%$ para contrastar si las afirmaciones del fabricante son correctas utilizando las siguientes hipótesis:
          <div style="margin:6px 0 0 24px;">
            $\\mathrm{H}_0$: Las afirmaciones del fabricante son correctas.<br>
            $\\mathrm{H}_1$: Las afirmaciones del fabricante no son ambas correctas.
          </div>
        </div>
        <div class="pts">[9]</div>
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
