import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.3. Coeficiente de correlación de rangos de Spearman",
    titulo: "Correlación de rangos de Spearman y prueba de hipótesis",
    tipo: 1,
    puntos: 6,
    traza: "2023NOVAISL01-TZ1-12"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Thurston cree que los artistas musicales más populares venden más álbumes.</p>
      <p>Comienza a investigar esta creencia seleccionando al azar ocho artistas musicales y recopilando datos sobre el número de seguidores que cada artista tiene en una plataforma de redes sociales en particular. Luego recopila datos sobre el número de álbumes que vendió cada artista en la primera semana tras el lanzamiento de un álbum. Sus datos se muestran en la <strong>Tabla 1</strong>.</p>
      <div style="text-align:center; font-family:Arial,sans-serif; font-weight:700; font-size:0.9rem; margin-top:8px;">Tabla 1</div>
      <table class="ib-table" style="font-size:0.86rem;">
        <tr>
          <th></th>
          <th>Artista 1</th><th>Artista 2</th><th>Artista 3</th><th>Artista 4</th><th>Artista 5</th><th>Artista 6</th><th>Artista 7</th><th>Artista 8</th>
        </tr>
        <tr>
          <th>Seguidores en redes sociales (en miles)</th>
          <td>$11\\,500$</td><td>$12\\,400$</td><td>$1300$</td><td>$2300$</td><td>$674$</td><td>$49\\,500$</td><td>$315$</td><td>$94\\,400$</td>
        </tr>
        <tr>
          <th>Álbumes vendidos en la 1.ª semana (en miles)</th>
          <td>$123$</td><td>$62.4$</td><td>$17.4$</td><td>$94.9$</td><td>$52.5$</td><td>$27$</td><td>$21.6$</td><td>$595.5$</td>
        </tr>
      </table>
      <p>Thurston decide calcular el coeficiente de correlación por rangos de Spearman.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> la tabla de rangos que se muestra en la <strong>Tabla 2</strong>.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div style="text-align:center; font-family:Arial,sans-serif; font-weight:700; font-size:0.9rem; margin-top:8px;">Tabla 2</div>
      <table class="ib-table" style="font-size:0.86rem;">
        <tr>
          <th></th>
          <th>Artista 1</th><th>Artista 2</th><th>Artista 3</th><th>Artista 4</th><th>Artista 5</th><th>Artista 6</th><th>Artista 7</th><th>Artista 8</th>
        </tr>
        <tr>
          <th>Rango — seguidores en redes sociales</th>
          <td>$4$</td><td>$3$</td><td>$6$</td><td>$5$</td><td>$7$</td><td>$2$</td><td>$8$</td><td>$1$</td>
        </tr>
        <tr>
          <th>Rango — álbumes vendidos en la 1.ª semana</th>
          <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td>$1$</td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el valor de $r_s$, el coeficiente de correlación por rangos de Spearman.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Thurston cree que los artistas con un mayor número de seguidores en redes sociales venden más álbumes en la primera semana. Realiza una prueba de hipótesis con un nivel de significación del $10\\%$ con la siguiente hipótesis nula:</p>
      <p style="margin-left:20px;">$\\text{H}_0$: En la población, no existe una relación monótona entre el número de seguidores en redes sociales y el número de álbumes vendidos en la primera semana.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> la hipótesis alternativa de Thurston.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <p>El valor crítico de $r_s$ para esta prueba es $0.643$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Indique</strong> la conclusión de la prueba de hipótesis, dando una razón.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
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
