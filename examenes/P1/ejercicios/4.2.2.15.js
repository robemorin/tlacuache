import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Diagrama de caja, frecuencia acumulada y probabilidad",
    tipo: 1,
    puntos: 15,
    traza: "2020NOVMSL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 15]</div>
      </div>

      <p><strong>${i}.</strong> En un equipo de corredores, cada atleta anota la distancia ($M$ millas) que ha recorrido en $30$ minutos.</p>
      <p>La mediana de las distancias es $4$ millas y el rango intercuartil es igual a $1.1$ millas.</p>
      <p>Toda esta información se muestra en el siguiente diagrama de caja y bigotes.</p>

      <div class="diagrama-box">
        <svg width="340" height="92" viewBox="0 0 340 92" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 12.5px;">
          <text x="170" y="16" text-anchor="middle" font-family="Arial, sans-serif" font-size="12">Millas recorridas en 30 minutos</text>
          <!-- Escala: 2->35, 3.4->140, 4->185, 4.5->222.5, 5.7->312.5 -->
          <line x1="35" y1="32" x2="35" y2="62" stroke="#111" stroke-width="1.3"/>
          <line x1="35" y1="47" x2="140" y2="47" stroke="#111" stroke-width="1.3"/>
          <rect x="140" y="32" width="82.5" height="30" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="185" y1="32" x2="185" y2="62" stroke="#111" stroke-width="1.3"/>
          <line x1="222.5" y1="47" x2="312.5" y2="47" stroke="#111" stroke-width="1.3"/>
          <line x1="312.5" y1="32" x2="312.5" y2="62" stroke="#111" stroke-width="1.3"/>
          <text x="35" y="80" text-anchor="middle">2</text>
          <text x="140" y="80" text-anchor="middle" font-style="italic">a</text>
          <text x="185" y="80" text-anchor="middle">4</text>
          <text x="222.5" y="80" text-anchor="middle">4.5</text>
          <text x="312.5" y="80" text-anchor="middle">5.7</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><strong>Halle</strong> el valor de $a$.</div>
        <div class="puntos">[2]</div>
      </div>

      <p>Las distancias en millas, $M$, se pueden convertir a distancias en kilómetros, $K$, utilizando la fórmula $K = \\dfrac{8}{5}M$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span><strong>Escriba</strong> en kilómetros (km) el valor de la mediana de las distancias.</div>
        <div class="puntos">[1]</div>
      </div>

      <p>La varianza de las distancias que han recorrido los atletas es igual a $\\dfrac{16}{9}\\text{ km}^2$. La desviación típica de dichas distancias es $b$ millas.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(c)</span><strong>Halle</strong> el valor de $b$.</div>
        <div class="puntos">[4]</div>
      </div>

      <p>En una carrera de $5\\text{ km}$ participaron un total de $600$ atletas de distintos equipos. En el siguiente gráfico de frecuencias acumuladas se muestra el tiempo que tardaron esos $600$ atletas en acabar la carrera de $5\\text{ km}$.</p>

      <div class="diagrama-box">
        <tlacuache-ejes width="420" height="320" x-min="0" x-max="50" y-min="0" y-max="600"
          x-step="10" y-step="100" x-label="tiempo (minutos)" y-label="frecuencia acumulada" grid="major">
          <tlacuache-poli_fa x="18,20,22,25,27,28,30,32,35,40,47" y="0,10,20,60,150,260,420,480,525,570,600" color="black" lineWidth="1.6"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>

      <p>Hubo $400$ atletas que tardaron entre $22$ y $m$ minutos en acabar la carrera de $5\\text{ km}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(d)</span><strong>Halle</strong> $m$.</div>
        <div class="puntos">[3]</div>
      </div>

      <p>A los primeros $150$ atletas que acabaron la carrera les dieron un premio.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(e)</span>Sabiendo que un atleta dado tardó entre $22$ y $m$ minutos en acabar la carrera de $5\\text{ km}$, <strong>calcule</strong> la probabilidad de que le hayan dado un premio.</div>
        <div class="puntos">[5]</div>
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
