import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.1. Funciones seno y coseno",
    titulo: "Modelo sinusoidal de horas de luz solar y error",
    tipo: 1,
    puntos: 15,
    traza: "2022MAYAISL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Boris registró el número de horas de luz solar el primer día de cada mes en una ciudad del hemisferio norte.</p>
      <p>Estos datos se representaron en un diagrama de dispersión. Luego se unieron los puntos mediante una curva suave, con punto mínimo $(0, 8)$ y punto máximo $(6, 16)$, tal como se muestra en el siguiente diagrama.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="460" height="290" x-min="0" x-max="13" y-min="0" y-max="18"
            x-step="3" y-step="4" x-label="mes del año (t)" y-label="horas de luz solar cada día (y)" grid="major">
          <tlacuache-plot fn="-4*cos(pi*x/6) + 12" x-min="0" x-max="12" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="0,8; 1,8.536; 2,10; 3,12; 4,14; 5,15.464; 6,16; 7,15.464; 8,14; 9,12; 10,10; 11,8.536; 12,8" point-style="dot" color="black" size="2.2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <p>Sea $y = f(t)$ la curva del diagrama, donde $t$ es el tiempo, medido en meses, desde que Boris registró estos valores por primera vez.</p>
      <p>Boris piensa que $f(t)$ podría modelarse mediante una función cuadrática.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> una razón por la cual una función cuadrática no sería un buen modelo para el número de horas de luz solar por día a lo largo de varios años.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Paula piensa que un mejor modelo es $f(t) = a\\cos(bt) + d$, $t \\ge 0$, para valores específicos de $a$, $b$ y $d$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Para el modelo de Paula, utilice el diagrama para <strong>escribir</strong>
          <div class="subapartado">(i) la amplitud.</div>
          <div class="subapartado">(ii) el período.</div>
          <div class="subapartado">(iii) la ecuación del eje principal.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>A partir de lo anterior, o de cualquier otro modo, halle</strong> la ecuación de este modelo en la forma:
          $$f(t) = a\\cos(bt) + d$$
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Para el primer año del modelo, <strong>halle</strong> el intervalo de tiempo durante el cual hay más de $10$ horas y $30$ minutos de luz solar por día.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>El número máximo real de horas de luz solar fue de $16$ horas y $14$ minutos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Calcule</strong> el porcentaje de error en el número máximo de horas de luz solar que Boris registró en el diagrama.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
