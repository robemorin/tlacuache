import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Recta de regresión lineal y coeficiente de Pearson",
    tipo: 1,
    puntos: 5,
    traza: "2022NOVAASL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 5]</span>
      </div>

      <p><strong>${i}.</strong> La siguiente tabla muestra las notas de un examen de Matemáticas ($x$) y las notas de un examen de Ciencias ($y$) que ha obtenido un grupo de ocho alumnos.</p>

      <table class="tabla-ib">
        <tbody>
          <tr>
            <th>Notas de Matemáticas ($x$)</th>
            <td>64</td><td>68</td><td>72</td><td>75</td><td>80</td><td>82</td><td>85</td><td>86</td>
          </tr>
          <tr>
            <th>Notas de Ciencias ($y$)</th>
            <td>67</td><td>72</td><td>77</td><td>76</td><td>84</td><td>83</td><td>89</td><td>91</td>
          </tr>
        </tbody>
      </table>

      <p>Para estos datos, la recta de regresión de $y$ sobre $x$ se puede escribir de la forma $y = ax + b$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong> el valor de $a$ y el valor de $b$.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Escriba</strong> el valor del coeficiente de correlación momento-producto de Pearson ($r$).</div>
        <div class="puntos">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span><strong>Utilice</strong> la ecuación de su recta de regresión para predecir la nota que obtendrá en el examen de Ciencias un alumno que haya obtenido una nota de $78$ en el examen de Matemáticas. Exprese la respuesta redondeando al número entero más próximo.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
