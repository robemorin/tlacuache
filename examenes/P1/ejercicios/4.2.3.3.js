import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.3. Medidas de tendencia central (media, mediana, moda)",
    titulo: "Media, mediana, moda, rango y cota inferior (Baloncesto)",
    tipo: 1,
    puntos: 7,
    traza: "2024MAYAISL01-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Los siguientes datos muestran las estaturas, en metros, de seis jugadores de un equipo de baloncesto.</p>
      <table class="ib-table">
        <tr>
          <td>$1.67$</td>
          <td>$1.60$</td>
          <td>$1.68$</td>
          <td>$2.31$</td>
          <td>$2.31$</td>
          <td>$2.19$</td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) Para estos seis jugadores, <strong>halle</strong>:
          <div class="subapartado">(i) la estatura media.</div>
          <div class="subapartado">(ii) la estatura mediana.</div>
          <div class="subapartado">(iii) la estatura modal.</div>
          <div class="subapartado">(iv) el rango de las estaturas.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <p>Un nuevo jugador, Gheorghe, se une al equipo. Su estatura se mide como $1.98\\text{ metros}$ redondeada al centímetro más cercano.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> la menor estatura posible de Gheorghe.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(i) $\\dfrac{1.67 + 1.60 + 1.68 + 2.31 + 2.31 + 2.19}{6} = \\dfrac{11.76}{6} = 1.96\\text{ m}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(ii) Datos ordenados: $1.60, 1.67, 1.68, 2.19, 2.31, 2.31 \\Rightarrow \\text{mediana} = \\dfrac{1.68 + 2.19}{2} = 1.935\\text{ m} \\quad (1.94\\text{ m})$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(iii) $2.31\\text{ m}$</span><span style="font-weight:700; white-space:nowrap;">A1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(iv) $2.31 - 1.60 = 0.71\\text{ m}$</span><span style="font-weight:700; white-space:nowrap;">A1 [6]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $1.975\\text{ m}$</span><span style="font-weight:700; white-space:nowrap;">A1 [1]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
