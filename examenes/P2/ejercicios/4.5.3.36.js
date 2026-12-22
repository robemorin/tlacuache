import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, probabilidad condicionada y binomial",
    tipo: 1,
    puntos: 15,
    traza: "2021MAYAASL02-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 15]</span>
    </div>

    <p><strong>${i}.</strong> 
      Los tiempos de vuelo ($T$ minutos) entre dos ciudades dadas siguen una distribución normal de media $75$ minutos y desviación típica igual a $\\sigma$ minutos.
    </p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> Sabiendo que el $2\\%$ de los tiempos de vuelo son superiores a $82$ minutos, <strong>halle</strong> el valor de $\\sigma$.</div>
      <span class="puntos">[3]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>Halle</strong> la probabilidad de que un vuelo elegido al azar tenga un tiempo de vuelo de más de $80$ minutos.</div>
      <span class="puntos">[2]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> Sabiendo que un vuelo dado entre esas dos ciudades ha durado más de $80$ minutos, <strong>halle</strong> la probabilidad de que haya durado menos de $82$ minutos.</div>
      <span class="puntos">[4]</span>
    </div>

    <p>En un día concreto, hay $64$ vuelos programados entre esas dos ciudades.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span> <strong>Halle</strong> el número esperado de vuelos que tendrán un tiempo de vuelo de más de $80$ minutos.</div>
      <span class="puntos">[3]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(e)</span> <strong>Halle</strong> la probabilidad de que más de $6$ de los vuelos programados en ese día concreto tengan un tiempo de vuelo de más de $80$ minutos.</div>
      <span class="puntos">[3]</span>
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
