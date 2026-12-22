import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.2. Modelos lineales",
    seccion: "2.2.2. Pendiente (gradiente) e intersecciones con los ejes",
    titulo: "Trayectoria lineal y parabólica de una pelota de béisbol",
    tipo: 1,
    puntos: 7,
    traza: "2023MAYAISL01-TZ1-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En un partido de béisbol, Sakura es la bateadora situada junto al plato de <em>home</em>. La pelota es lanzada hacia el plato de <em>home</em> siguiendo una trayectoria que puede modelarse mediante la siguiente función:</p>
      $$y = -0.045x + 2.$$
      <p>En este modelo, $x$ es la distancia horizontal de la pelota desde el punto de lanzamiento e $y$ es la altura vertical de la pelota sobre el suelo. Ambas se miden en metros.</p>
      <p>El resultado del lanzamiento se denomina <em>strike</em> si la altura de la pelota está entre $0.53\\text{ m}$ y $1.24\\text{ m}$ en algún momento mientras pasa sobre el plato de <em>home</em>. La longitud del plato de <em>home</em> es de $0.43\\text{ m}$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está a escala</div>
        <svg width="420" height="175" viewBox="0 0 420 175" xmlns="http://www.w3.org/2000/svg">
          <!-- Trayectoria de la pelota -->
          <line x1="40" y1="22" x2="360" y2="95" stroke="#111" stroke-width="1.5"/>
          <polygon points="360,95 352,90 354,97" fill="#111"/>
          <!-- Pelota -->
          <circle cx="105" cy="37" r="9" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <path d="M 101 30 Q 105 37 101 44 M 109 30 Q 105 37 109 44" fill="none" stroke="#111" stroke-width="0.9"/>
          <text x="195" y="45" font-family="Georgia, serif" font-size="12" transform="rotate(13, 195, 45)">trayectoria de la pelota</text>
          <!-- Cambio vertical a -->
          <line x1="220" y1="63" x2="220" y2="95" stroke="#111" stroke-width="1.1"/>
          <polygon points="220,63 217,70 223,70" fill="#111"/>
          <polygon points="220,95 217,88 223,88" fill="#111"/>
          <line x1="220" y1="95" x2="360" y2="95" stroke="#111" stroke-width="1" stroke-dasharray="4,4"/>
          <text x="208" y="83" font-family="Georgia, serif" font-style="italic" font-size="13">a</text>
          <!-- Suelo y plato de home -->
          <line x1="40" y1="145" x2="380" y2="145" stroke="#111" stroke-width="1.3"/>
          <text x="45" y="139" font-family="Georgia, serif" font-size="12">suelo</text>
          <rect x="220" y="142" width="115" height="5" fill="#111"/>
          <text x="277" y="135" font-family="Georgia, serif" font-size="12" text-anchor="middle">plato de home</text>
          <!-- Cota 0.43 -->
          <line x1="220" y1="156" x2="335" y2="156" stroke="#111" stroke-width="1"/>
          <polygon points="220,156 227,153 227,159" fill="#111"/>
          <polygon points="335,156 328,153 328,159" fill="#111"/>
          <text x="277" y="170" font-family="Georgia, serif" font-size="12" text-anchor="middle">0.43</text>
        </svg>
      </div>
      <p>Cuando la pelota llega al borde delantero del plato de <em>home</em>, su altura sobre el suelo es de $1.25\\text{ m}$. La altura de la pelota cambia en $a\\text{ metros}$ a medida que recorre la longitud del plato de <em>home</em>.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Halle</strong> el valor de $a$.</div>
          <div class="subapartado">(ii) <strong>Justifique</strong> por qué este lanzamiento es un <em>strike</em>.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p>En el siguiente lanzamiento, Sakura batea la pelota hacia un muro de $5\\text{ metros}$ de altura. La distancia horizontal del muro desde el punto donde se bateó la pelota es de $96\\text{ metros}$. La trayectoria de la pelota después de ser bateada puede modelarse mediante la función $h(d)$:</p>
      $$h(d) = -0.01d^2 + 1.04d + 0.66, \\quad \\text{para } h, d > 0.$$
      <p>En este modelo, $h$ es la altura de la pelota sobre el suelo y $d$ es la distancia horizontal de la pelota desde el punto donde fue bateada. Tanto $h$ como $d$ se miden en metros.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Determine</strong> si la pelota pasará por encima del muro. <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(i) $a = (-)0.045 \\times 0.43 = (-)0.0194\\text{ m} \\quad (0.01935\\text{ m})$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(ii) Altura al final del plato: $1.25 - 0.01935 = 1.23065\\text{ m}$; como $0.53 < 1.23065 < 1.24$, es un <em>strike</em>.</span><span style="font-weight:700; white-space:nowrap;">A1 R1 AG [4]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $h(96) = -0.01(96)^2 + 1.04(96) + 0.66 = 8.34\\text{ m}$. Como $8.34 > 5$, la pelota pasará por encima del muro.</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 A1 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
