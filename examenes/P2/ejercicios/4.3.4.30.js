import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Correlación de Pearson, extrapolación y regresión x sobre y",
    tipo: 1,
    puntos: 7,
    traza: "2024MAYAASL02-TZ1-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 7]</div>
    </div>

    <p><strong>${i}.</strong> Una clase realiza dos exámenes, Examen A y Examen B. Cada examen se califica sobre un total de $100$ puntos. Las puntuaciones de los alumnos se muestran en la siguiente tabla.</p>

    <table class="datos">
      <tr>
        <th>Alumno</th>
        <td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td>
      </tr>
      <tr>
        <th>Examen A</th>
        <td>52</td><td>71</td><td>100</td><td>93</td><td>81</td><td>80</td><td>88</td><td>100</td><td>70</td><td>61</td>
      </tr>
      <tr>
        <th>Examen B</th>
        <td>58</td><td>80</td><td>92</td><td>98</td><td>90</td><td>82</td><td>100</td><td>100</td><td>65</td><td>74</td>
      </tr>
    </table>

    <p>Sea $x$ la puntuación en el Examen A e $y$ la puntuación en el Examen B. El profesor halla que la ecuación de la recta de regresión de $y$ sobre $x$ para estas puntuaciones es $y = 0.822x + 18.4$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Halle</strong> el valor del coeficiente de correlación momento-producto de Pearson, $r$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <p>Giovanni estuvo ausente en el Examen A y Paulo estuvo ausente en el Examen B. El profesor utiliza la recta de regresión de $y$ sobre $x$ para estimar las puntuaciones faltantes.</p>
    <p>Paulo obtuvo $10$ puntos en el Examen A. El profesor estimó su puntuación en el Examen B en $27$ al entero más cercano usando el siguiente cálculo: $y = 0.822(10) + 18.4 \\approx 27$.</p>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Dé una razón</strong> por la cual este método no es apropiado para Paulo.</div>
      <div class="inciso-puntaje">[1]</div>
    </div>

    <p>Giovanni obtuvo $90$ puntos en el Examen B. El profesor estimó su puntuación en el Examen A en $87$ al entero más cercano usando el siguiente cálculo: $90 = 0.822x + 18.4$, de modo que $x = \\dfrac{90 - 18.4}{0.822} \\approx 87$.</p>

    <div class="inciso">
      <div class="inciso-texto">(c) &nbsp; (i) &nbsp; <strong>Dé una razón</strong> por la cual este método no es apropiado para Giovanni.</div>
      <div class="inciso-puntaje"></div>
    </div>
    <div class="inciso subinciso">
      <div class="inciso-texto">(ii) &nbsp; Utilice un método apropiado para <strong>mostrar que</strong> la puntuación estimada en el Examen A para Giovanni es $86$ al entero más cercano.</div>
      <div class="inciso-puntaje">[4]</div>
    </div>

    <div class="respuesta-box respuesta-pagina-aparte">
      <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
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
