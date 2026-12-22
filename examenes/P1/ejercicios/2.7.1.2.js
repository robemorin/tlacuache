import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.7. Modelos cúbicos y de potencia",
    seccion: "2.7.1. Modelos cúbicos y de variación",
    titulo: "Modelo cúbico y cuadrático de variación (Grandes felinos)",
    tipo: 1,
    puntos: 8,
    traza: "2024MAYAISL01-TZ1-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Al estudiar grandes felinos, los investigadores utilizan un modelo en el cual la masa ($m$ kilogramos) de un animal es directamente proporcional al cubo de su altura a la cruz ($h$ metros).</p>
      <p>Un guepardo tiene una masa de $64\\text{ kg}$ y una altura a la cruz de $0.8\\text{ metros}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) Utilice el modelo para <strong>hallar</strong> una expresión para $m$ en términos de $h$.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior, halle</strong> la masa de un guepardo diferente, con una altura a la cruz de $0.75\\text{ metros}$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p>La «ley de Rubner» establece que las necesidades energéticas de un animal ($E$) son directamente proporcionales al cuadrado de $h$.</p>
      <p>Las necesidades energéticas de un león de masa $220\\text{ kg}$ son $k$ veces las necesidades energéticas de un guepardo de masa $64\\text{ kg}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(i) $m = ch^3 \\Rightarrow 64 = c(0.8)^3 \\Rightarrow c = \\dfrac{64}{0.512} = 125 \\Rightarrow m = 125h^3$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(ii) $m = 125(0.75)^3 = 52.734375 \\Rightarrow 52.7\\text{ kg}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [4]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Para el león: $220 = 125h_L^3 \\Rightarrow h_L = \\sqrt[3]{\\dfrac{220}{125}} = 1.20736\\dots\\text{ m}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1)</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$k = \\dfrac{E_L}{E_G} = \\left(\\dfrac{h_L}{h_G}\\right)^2 = \\left(\\dfrac{1.20736\\dots}{0.8}\\right)^2 = \\left(\\dfrac{220}{64}\\right)^{2/3} = 2.28 \\quad (2.27769\\dots)$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [4]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
