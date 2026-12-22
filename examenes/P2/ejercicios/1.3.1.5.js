import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.1. Interés compuesto",
    titulo: "Interés compuesto y progresión geométrica de ahorros",
    tipo: 1,
    puntos: 16,
    traza: "2021MAYAASL02-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 16]</span>
    </div>

    <p><strong>${i}.</strong> Dos amigos, Amelia y Bill, se proponen ahorrar $\\$20000$. Cada uno tiene $\\$9000$ para invertir.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> Amelia invierte sus $\\$9000$ en una cuenta que ofrece una tasa de interés del $7\\%$ anual compuesto <strong>anualmente</strong>.</div>
      <span class="puntos"></span>
    </div>
    <div class="subapartado">
      <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(i)</span> <strong>Halle</strong> el valor de la inversión de Amelia después de $5$ años, redondeando a la centena de dólares más próxima.</div>
      <span class="puntos"></span>
    </div>
    <div class="subapartado">
      <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span> <strong>Determine</strong> el número de años necesarios para que la inversión de Amelia alcance el objetivo.</div>
      <span class="puntos">[5]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> Bill invierte sus $\\$9000$ en una cuenta que ofrece una tasa de interés del $r\\%$ anual compuesto <strong>mensualmente</strong>, donde $r$ se fija con dos cifras decimales.<br><strong>Halle</strong> el valor mínimo de $r$ necesario para que Bill alcance el objetivo después de $10$ años.</div>
      <span class="puntos">[3]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> Un tercer amigo, Chris, también quiere alcanzar el objetivo de $\\$20000$. Guarda su dinero en una caja fuerte donde no genera intereses. Su sistema consiste en añadir más dinero a esta caja fuerte cada año. Cada año añadirá la mitad de la cantidad añadida el año anterior.</div>
      <span class="puntos"></span>
    </div>
    <div class="subapartado">
      <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(i)</span> <strong>Muestre que</strong> Chris nunca alcanzará el objetivo si su depósito inicial es de $\\$9000$.</div>
      <span class="puntos"></span>
    </div>
    <div class="subapartado">
      <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span> <strong>Halle</strong> la cantidad que Chris necesita depositar inicialmente para alcanzar el objetivo después de $5$ años. Dé su respuesta redondeada al dólar más próximo.</div>
      <span class="puntos">[8]</span>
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
