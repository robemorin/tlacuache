import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.1. Operaciones numéricas",
    seccion: "1.1.1. Notación científica",
    titulo: "Volumen de un planeta esférico en notación científica",
    tipo: 1,
    puntos: 4,
    traza: "2021MAYAASL01-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 4]</span>
      </div>

      <p><strong>${i}.</strong> El diámetro de un planeta esférico es $6 \\times 10^4\\text{ km}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Escriba</strong> el radio del planeta.</div>
        <span class="puntos">[1]</span>
      </div>

      <p>El volumen del planeta se puede expresar en la forma $\\pi(a \\times 10^k)\\text{ km}^3$, donde $1 \\le a < 10$ y $k \\in \\mathbb{Z}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>Halle</strong> el valor de $a$ y el valor de $k$.</div>
        <span class="puntos">[3]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
