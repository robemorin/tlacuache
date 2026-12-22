import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.2. Modelos lineales",
    seccion: "2.2.2. Pendiente (gradiente) e intersecciones con los ejes",
    titulo: "Modelo lineal de costo y envío de pizzas",
    tipo: 1,
    puntos: 6,
    traza: "2020NOVStudiesSL01-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La empresa <em>Olava's Pizza Company</em> elabora y envía a domicilio pizzas de queso grandes.</p>
      <p>El costo total para el cliente, $C$, en kinas de Papúa Nueva Guinea (PGK), está modelizado por la función</p>
      $$C(n) = 34.50n + 8.50, \\quad n \\ge 2, \\; n \\in \\mathbb{Z},$$
      <p>donde $n$ es el número de pizzas de queso grandes que se han pedido. Este costo total incluye un costo fijo por el envío.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Indique</strong>, en el contexto de esta pregunta:
          <div class="subapartado">(i) Qué representa el valor $34.50$.</div>
          <div class="subapartado">(ii) Qué representa el valor $8.50$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> el número mínimo de pizzas que se pueden pedir.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <p>Kaelani tiene $450\\text{ PGK}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el número máximo de pizzas de queso grandes que puede pedir Kaelani a <em>Olava's Pizza Company</em>.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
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
