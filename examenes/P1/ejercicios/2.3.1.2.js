import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.1. Ecuaciones cuadráticas",
    titulo: "Distancia de frenado proporcional al cuadrado de la velocidad",
    tipo: 1,
    puntos: 5,
    traza: "2023MAYAISL01-TZ1-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Cuando se aplican por completo los frenos de un automóvil, este continúa recorriendo cierta distancia antes de detenerse por completo. Esta distancia de frenado, $d$, en metros, es directamente proporcional al cuadrado de la velocidad del automóvil, $v$, en kilómetros por hora ($\\text{km h}^{-1}$).</p>
      <p>Cuando un automóvil circula a una velocidad de $50\\text{ km h}^{-1}$, recorre $12.3\\text{ m}$ después de aplicar los frenos por completo antes de detenerse totalmente.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Determine</strong> una ecuación para $d$ en función de $v$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>La policía puede utilizar esta ecuación para estimar si los automóviles superan el límite de velocidad.</p>
      <p>Se determina que un automóvil recorrió $33\\text{ m}$, después de aplicar los frenos por completo, antes de detenerse totalmente.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilice su ecuación del apartado (a) para <strong>estimar</strong> la velocidad a la que circulaba este automóvil antes de aplicar los frenos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Una vez aplicados los frenos por completo, <strong>identifique</strong> otra variable aparte de la velocidad que podría afectar la distancia de frenado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $d = kv^2 \\Rightarrow 12.3 = k(50)^2 \\Rightarrow k = 0.00492 \\Rightarrow d = 0.00492v^2$ (o $d = \\dfrac{v^2}{203}$)</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $33 = 0.00492v^2 \\Rightarrow v = 81.9\\text{ km h}^{-1} \\quad (81.8982\\dots)$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Cualquier variable razonable posterior al frenado: material de la carretera, condiciones climáticas, estado de los frenos, peso/tipo de vehículo, pendiente, fricción/tracción, resistencia del viento.</span><span style="font-weight:700; white-space:nowrap;">R1 [1]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
