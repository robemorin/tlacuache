import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.4. Área del triángulo",
    titulo: "Reglas del seno, coseno y áreas en campo triangular",
    tipo: 1,
    puntos: 16,
    traza: "2024MAYAASL02-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 16]</div>
    </div>

    <p><strong>${i}.</strong> <strong>Todos los ángulos en esta pregunta están dados en grados.</strong></p>

    <p>Una granjera posee un terreno situado entre un muro y un seto. El muro tiene una longitud de $50\\text{ m}$ y se extiende entre los puntos $O$ y $A$. El seto se encuentra con el muro en $O$ y el ángulo entre el muro y el seto es de $28^\\circ$.</p>
    <p>La granjera planea formar un campo triangular para sus cabras premiadas colocando una cerca de longitud fija de $25$ metros desde el punto $A$ hasta el seto. La cerca se encuentra con el seto en un punto $B$. La información se muestra en el siguiente diagrama.</p>

    <div class="diagrama-centro">
      <div class="nota-escala">la figura no está dibujada a escala</div>
      <svg width="340" height="170" viewBox="0 0 340 170" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
        <!-- Muro OA: A=(55, 130), O=(285, 130) -->
        <line x1="55" y1="130" x2="285" y2="130" stroke="#111" stroke-width="1.6"/>
        <rect x="55" y="130" width="230" height="18" fill="#f1f5f9" stroke="#111" stroke-width="0.9"/>
        <!-- Seto desde O=(285, 130) hacia arriba izquierda (ángulo 28° aprox) -->
        <line x1="285" y1="130" x2="40" y2="18" stroke="#111" stroke-width="1.6"/>
        <!-- Cerca AB: B=(95, 43) -->
        <line x1="55" y1="130" x2="95" y2="43" stroke="#111" stroke-width="1.4"/>
        <!-- Puntos -->
        <circle cx="55" cy="130" r="2.8" fill="#111"/>
        <circle cx="285" cy="130" r="2.8" fill="#111"/>
        <circle cx="95" cy="43" r="2.8" fill="#111"/>
        <!-- Arco 28° -->
        <path d="M 245,130 A 40,40 0 0,1 250,114" fill="none" stroke="#111" stroke-width="1.1"/>
        <text x="218" y="124">28°</text>
        <!-- Etiquetas -->
        <text x="40" y="135">A</text>
        <text x="292" y="135">O</text>
        <text x="80" y="45">B</text>
        <text x="155" y="124">50 m</text>
        <text x="80" y="92">25 m</text>
        <text x="155" y="164">muro</text>
        <text x="165" y="60">seto</text>
      </svg>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; (i) &nbsp; <strong>Halle</strong> las dos posibles medidas de $O\\hat{A}B$, dando sus respuestas en grados.</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(ii) &nbsp; <strong>A partir de lo anterior, halle</strong> las dos posibles áreas del campo triangular.</div>
      <div class="inciso-puntaje">[8]</div>
    </div>

    <p>Una de las cabras, Brenda, se pelea con las demás. La granjera planea colocar una segunda cerca de longitud fija de $10$ metros entre el muro y el seto para formar un pequeño campo triangular dentro de $OAB$ para Brenda. La información se muestra en el siguiente diagrama.</p>

    <div class="diagrama-centro">
      <div class="nota-escala">la figura no está dibujada a escala</div>
      <svg width="340" height="145" viewBox="0 0 340 145" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
        <line x1="55" y1="120" x2="285" y2="120" stroke="#111" stroke-width="1.4"/>
        <line x1="285" y1="120" x2="40" y2="12" stroke="#111" stroke-width="1.4"/>
        <line x1="55" y1="120" x2="95" y2="36" stroke="#111" stroke-width="1.3"/>
        <!-- C=(145, 120), D=(205, 84) -->
        <line x1="145" y1="120" x2="205" y2="84" stroke="#111" stroke-width="1.3"/>
        <circle cx="55" cy="120" r="2.5" fill="#111"/>
        <circle cx="285" cy="120" r="2.5" fill="#111"/>
        <circle cx="95" cy="36" r="2.5" fill="#111"/>
        <circle cx="145" cy="120" r="2.5" fill="#111"/>
        <circle cx="205" cy="84" r="2.5" fill="#111"/>
        <path d="M 245,120 A 40,40 0 0,1 250,104" fill="none" stroke="#111" stroke-width="1.1"/>
        <text x="218" y="114">28°</text>
        <text x="40" y="125">A</text>
        <text x="292" y="125">O</text>
        <text x="90" y="30">B</text>
        <text x="138" y="114">C</text>
        <text x="208" y="80">D</text>
        <text x="42" y="82">25 m</text>
        <text x="148" y="96">10 m</text>
        <text x="155" y="138">muro</text>
        <text x="165" y="52">seto</text>
      </svg>
    </div>

    <p>El pequeño campo triangular $OCD$ tiene un área de $60\\text{ m}^2$. Sea $x$ la distancia $OC$ e $y$ la distancia $OD$.</p>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Muestre que</strong> $x^2 + y^2 = 100 + \\dfrac{240}{\\tan 28^\\circ}$.</div>
      <div class="inciso-puntaje">[5]</div>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(c) &nbsp; <strong>A partir de lo anterior, determine</strong> las dos posibles longitudes de $OC$.</div>
      <div class="inciso-puntaje">[3]</div>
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
