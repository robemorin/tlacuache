// tlacuache-modulo.js
/*
 * NOTA DE USO — Estadística 1-Var y 2-Var (convención de dos capas):
 * - Funciones de DATOS (devuelven un objeto con los resultados numéricos):
 *     tlacu.stat['1varStat'](x, frecuencia = [])
 *     tlacu.stat['2varStat'](x, y)
 * - Funciones de PANTALLA (devuelven la tabla HTML estilo calculadora TI-84):
 *     tlacu.stat.calc_1varStat(x, frecuencia = [])
 *     tlacu.stat.calc_2varStat(x, y)
 * Compatibilidad: el código existente que llama a `calc_2varStat(x, y)` sigue
 * funcionando exactamente igual sin necesidad de cambios.
 */
import jStat from "https://cdn.jsdelivr.net/npm/jstat@latest/+esm";

export const pregunta = {
    hayRepetidos(arreglo) {
        /*
        Esta función se usa para saber si en el arreglo (que son strings) hay algún elemento repetido
        */
        // Usar un Set para detectar duplicados de manera eficiente
        const seen = new Set();
        for (const item of arreglo) {
            if (seen.has(item)) {
                return true;
            }
            seen.add(item);
        }
        return false;
    }
}
export const poli = {
    simplificar(v) {
        //Se debe modificar para que imprima con fracciones en caso de ser
        while (v[0] == 0) {
            if (v.length == 1) return [0]
            v.shift();
        }
        const V = []
        const n = v.length;
        if (n == 0) return [0]
        for (let k = 0; k < n; ++k) {
            if (!Array.isArray(v[k])) {
                if (v[k] != 0) V.push(v[k])
            } else {
                let d = tlacu.mcd(v[k])
                let num = v[k][0] / d
                let den = v[k][1] / d
                if (den < 0) {
                    num = -num
                    den = -den
                }
                if (num == 0) V.push(0)
                else if (den == 1) V.push(num)
                else V.push([num, den])
            }

        }
        return V

    },
    derivate(v) {
        const n = v.length - 1
        const d = []
        for (var k = 0; k < n; ++k) {
            d.push(v[k] * (n - k))
        }
        return d
    },
    sumar(v1, v2) {
        const n1 = v1.length
        const n2 = v2.length
        const n = Math.max(n1, n2)
        const v1_clone = v1.slice()
        const v2_clone = v2.slice()
        const output = []
        for (let k = 0; k < n - n1; ++k) v1_clone.unshift(0)
        for (let k = 0; k < n - n2; ++k) v2_clone.unshift(0)
        for (let k = 0; k < n; ++k) {
            output.push(v1_clone[k] + v2_clone[k])
        }
        while (output[0] == 0) {
            output.shift()
        }
        return output



    },
    eval(v, x) {//Solo un valor
        let y = 0
        for (let k = 0; k < v.length; ++k) {
            y += v[k] * x ** (v.length - k - 1)
        }
        return y
    },
    evalM(v, x) {
        let y = []
        for (let i = 0; i < x.length; ++i) {
            y[i] = 0
            for (let k = 0; k < v.length; ++k) {
                y[i] += v[k] * x[i] ** (v.length - k - 1)
            }
        }
        return y
    },
    raiz(a, b, discriminante, p, q) {//a/b*discriminante^(p/q)

        if (p > 0) {
            if (b == 1) return `$ ${(a < 0 ? '-' : '')} ${(Math.abs(a) == 1 ? '' : Math.abs(a))} \\sqrt[${(q == 2 ? '' : q)}]{${discriminante}^{${p == 1 ? '' : p}}} $`
            else return `$${(a < 0 ? '-' : '')} \\frac{ ${(Math.abs(a) == 1 ? '' : Math.abs(a))} \\sqrt[${(q == 2 ? '' : q)}]{${discriminante}^{${p == 1 ? '' : p}}}}{${b}}$`
        } else {
            return `$${(a < 0 ? '-' : '')} \\frac{${Math.abs(a)}}{${b == 1 ? "" : b}\\sqrt[${(q == 2 ? '' : q)}]{${discriminante}^{${p == -1 ? '' : -p}}}}$`
        }
    },
    print(v) {
        //Se debe modificar para que imprima con fracciones en caso de ser
        while (v[0] == 0) {
            if (v.length == 1) return '0'
            v.shift();
        }

        const n = v.length;
        if (n == 0) return '0'
        let S

        if (n == 1) { //Solo un número
            if (Array.isArray(v[0])) {//Fracción
                S = `${v[0][0] * v[0][1] < 0 ? "-" : ""} \\frac{${Math.abs(v[0][0])}}{${Math.abs(v[0][1])}}`
            } else {
                S = `${v[0] < 0 ? "-" : ""} ${Math.abs(v[0])}`
            }


        } else if (n == 2) {
            if (Array.isArray(v[0])) {//Fracción
                S = `${v[0][0] * v[0][1] < 0 ? "-" : ""} \\frac{${Math.abs(v[0][0])}}{${Math.abs(v[0][1])}}x`
            } else {
                S = `${v[0] < 0 ? "-" : ""} ${Math.abs(v[0]) == 1 ? '' : Math.abs(v[0])} x`
            }
        } else {
            if (Array.isArray(v[0])) {//Fracción

                S = `${v[0][0] * v[0][1] < 0 ? "-" : ""} \\frac{${Math.abs(v[0][0])}}{${Math.abs(v[0][1])}}x^{${n - 1}}`
            } else {
                S = `${v[0] < 0 ? "-" : ""} ${Math.abs(v[0]) == 1 ? '' : Math.abs(v[0])}x^{${n - 1}}`
            }
        }

        for (let k = 1; k < n; ++k) {
            if (!Array.isArray(v[k])) {
                if (v[k] != 0) {
                    if (k == n - 1) {
                        S += (v[k] < 0 ? "-" : "+") + Math.abs(v[k])
                    } else if (k == n - 2) {
                        S += (v[k] < 0 ? "-" : "+") + (Math.abs(v[k]) == 1 ? '' : Math.abs(v[k])) + "x"
                    } else S += (v[k] < 0 ? "-" : "+") + (Math.abs(v[k]) == 1 ? '' : Math.abs(v[k])) + "x^" + (n - k - 1)
                }
            } else {
                if (v[k][0] != 0) {
                    if (k == n - 1) {
                        S += ` ${(v[k][0] * v[k][1] < 0 ? "-" : "+")} \\frac{${Math.abs(v[k][0])}}{${Math.abs(v[k][1])}}`
                    } else if (k == n - 2) {
                        S += `${(v[k][0] * v[k][1] < 0 ? "-" : "+")} \\frac{${Math.abs(v[k][0])}}{${Math.abs(v[k][1])}} x`
                    } else S += `${(v[k][0] * v[k][1] < 0 ? "-" : "+")} \\frac{${Math.abs(v[k][0])}}{${Math.abs(v[k][1])}} x^{${n - k - 1}}`
                }
            }
        }

        S = S.replaceAll(' ', '')
        S = S.replace(/\^\{([^}]+)\}/g, "^$1");
        return S
    }
}
export const stat = {
    linReg(x, y) {
        if (x === undefined) {
            console.log('Sintaxis:tlacu.stat.linReg([x1,x2,...],[y1,y2,...])')
            console.error("error linReg")
            return null
        }

        const n = x.length
        var xm = stat.mean(x)
        var ym = stat.mean(y)
        var Sumxy = 0
        var Sx = 0
        for (var k = 0; k < n; ++k) {
            Sumxy += x[k] * y[k]
            Sx += Math.pow(x[k] - xm, 2)
        }
        var m = (Sumxy - n * xm * ym) / (Sx)
        var b = ym - m * xm
        return [m, b]
    },
    mean(x) {
        if (x === undefined) {
            console.log('Sintaxis:tlacu.stat.mean([x1,x2,...])')
            console.error("error mean")
            return null
        }
        let S = 0
        const n = x.length
        for (let k = 0; k < n; ++k) {
            S += x[k]
        }
        return S / n
    },
    pearson(x, y) {
        if (x === undefined) {
            console.log('Sintaxis:tlacu.stat.pearson([x1,x2,...],[y1,y2,...])')
            console.error("error pearson")
            return null
        }
        const n = x.length
        let Sumxy = 0
        let Sumx = 0
        let Sumx2 = 0
        let Sumy = 0
        let Sumy2 = 0
        for (let k = 0; k < n; ++k) {
            Sumx += x[k]
            Sumx2 += x[k] * x[k]
            Sumy += y[k]
            Sumy2 += y[k] * y[k]
            Sumxy += x[k] * y[k]
        }
        return (n * Sumxy - Sumx * Sumy) / Math.sqrt((n * Sumx2 - Sumx * Sumx) * (n * Sumy2 - Sumy * Sumy))
    },
    //-------------------------
    spearman(arr1, arr2) {
        // Verificar si las longitudes de los arreglos son iguales
        if (arr1.length !== arr2.length) {
            throw new Error('Los arreglos tienen longitudes diferentes');
        }

        // Crear copias de los arreglos originales
        const arr1Copy = arr1.slice();
        const arr2Copy = arr2.slice();

        // Función de clasificación para obtener los rangos
        function compare(a, b) {
            return a - b;
        }

        // Clasificar los arreglos y obtener los rangos
        arr1Copy.sort(compare);
        arr2Copy.sort(compare);

        // Función para obtener los rangos de los elementos en el arreglo
        function obtenerRangos(arr) {
            const ranks = {};
            for (let i = 0; i < arr.length; i++) {
                const val = arr[i];
                if (ranks[val] === undefined) {
                    ranks[val] = [i + 1];
                } else {
                    ranks[val].push(i + 1);
                }
            }
            return ranks;
        }

        // Obtener los rangos de los arreglos
        const ranks1 = obtenerRangos(arr1Copy);
        const ranks2 = obtenerRangos(arr2Copy);

        // Calcular la diferencia de rangos al cuadrado
        let dSquared = 0;
        for (let i = 0; i < arr1Copy.length; i++) {
            const diff = ranks1[arr1[i]].reduce((acc, val) => acc + val, 0) / ranks1[arr1[i]].length -
                ranks2[arr2[i]].reduce((acc, val) => acc + val, 0) / ranks2[arr2[i]].length;
            dSquared += diff * diff;
        }

        // Calcular la correlación de Spearman
        const n = arr1Copy.length;
        const spearmanCorrelation = 1 - (6 * dSquared) / (n * (n * n - 1));
        return spearmanCorrelation;
    },
    // DATOS: Devuelve objeto numérico equivalente a 2-Var Stats de la TI-84
    '2varStat'(x, y) {
        if (!Array.isArray(x) || !Array.isArray(y) || x.length === 0 || x.length !== y.length) {
            console.error("error 2varStat: se requieren dos arreglos x, y no vacíos de igual longitud");
            return null;
        }
        const n = x.length;
        const meanX = this.mean(x);
        const meanY = this.mean(y);
        let sumX = 0, sumY = 0, sumX2 = 0, sumY2 = 0, sumXY = 0, SxSq = 0, SySq = 0;
        for (let k = 0; k < n; ++k) {
            sumX += x[k];
            sumY += y[k];
            sumX2 += x[k] * x[k];
            sumY2 += y[k] * y[k];
            sumXY += x[k] * y[k];
            SxSq += Math.pow(x[k] - meanX, 2);
            SySq += Math.pow(y[k] - meanY, 2);
        }
        const varPopX = SxSq / n;
        const varPopY = SySq / n;
        const varSampleX = n > 1 ? SxSq / (n - 1) : NaN;
        const varSampleY = n > 1 ? SySq / (n - 1) : NaN;
        return {
            n,
            meanX, sumX, sumX2,
            sx: n > 1 ? Math.sqrt(varSampleX) : NaN,
            sigmaX: Math.sqrt(varPopX),
            varPopX, varSampleX,
            meanY, sumY, sumY2,
            sy: n > 1 ? Math.sqrt(varSampleY) : NaN,
            sigmaY: Math.sqrt(varPopY),
            varPopY, varSampleY,
            sumXY
        };
    },
    // PANTALLA (HTML): Emula la pantalla 2-Var Stats de la calculadora TI-84
    calc_2varStat(x, y) {
        const d = this['2varStat'](x, y);
        if (!d) return '';
        const S = `<div class="calculadora-container">
        <center>
        <table class="calculadora">
        <thead>
            <tr>
            <th class="calculadora-header" style='background-color:#333;color:white'><strong>2 Var Stats</strong></th>
            </tr>
        </thead>
        <tbody>
            <tr><td>$\\overline x = ${d.meanX}$</td></tr>
            <tr><td>$\\sum x = ${d.sumX}$</td></tr>
            <tr><td>$\\sum x^2 = ${d.sumX2}$</td></tr>
            <tr><td>$S_x = ${d.sx}$</td></tr>
            <tr><td>$\\sigma_x = ${d.sigmaX}$</td></tr>
            <tr><td>$n = ${d.n}$</td></tr>
            <tr><td>$\\overline y = ${d.meanY}$</td></tr>
            <tr><td>$\\sum y = ${d.sumY}$</td></tr>
            <tr><td>$\\sum y^2 = ${d.sumY2}$</td></tr>
            <tr><td>$S_y = ${d.sy}$</td></tr>
            <tr><td>$\\sigma_y = ${d.sigmaY}$</td></tr>
            <tr><td>$\\sum xy = ${d.sumXY}$</td></tr>
        </tbody>
        </table></center>
    </div>
    <div class="fin"></div>
    `;
        return S
    },
    // PANTALLA (HTML): Emula la pantalla 1-Var Stats de la calculadora TI-84
    calc_1varStat(x, frecuencia = []) {
        const d = this['1varStat'](x, frecuencia);
        if (!d) return '';
        return `<div class="calculadora-container">
        <center>
        <table class="calculadora">
        <thead>
            <tr>
            <th class="calculadora-header" style='background-color:#333;color:white'><strong>1 Var Stats</strong></th>
            </tr>
        </thead>
        <tbody>
            <tr><td>$\\overline x = ${d.mean}$</td></tr>
            <tr><td>$\\sum x = ${d.sumX}$</td></tr>
            <tr><td>$\\sum x^2 = ${d.sumX2}$</td></tr>
            <tr><td>$S_x = ${d.sx}$</td></tr>
            <tr><td>$\\sigma_x = ${d.sigma}$</td></tr>
            <tr><td>$n = ${d.n}$</td></tr>
            <tr><td>$\\text{min}X = ${d.min}$</td></tr>
            <tr><td>$Q_1 = ${d.q1}$</td></tr>
            <tr><td>$\\text{Med} = ${d.median}$</td></tr>
            <tr><td>$Q_3 = ${d.q3}$</td></tr>
            <tr><td>$\\text{max}X = ${d.max}$</td></tr>
        </tbody>
        </table></center>
    </div>
    <div class="fin"></div>
    `;
    },
    // DATOS: Devuelve objeto numérico equivalente a 1-Var Stats de la TI-84
    '1varStat'(x, frecuencia = []) {
        if (!Array.isArray(x) || x.length === 0) {
            console.error("error 1varStat: se requiere un arreglo x no vacío");
            return null;
        }
        const usaFreq = Array.isArray(frecuencia) && frecuencia.length === x.length;
        let n = 0;
        let sumX = 0;
        let sumX2 = 0;

        if (usaFreq) {
            for (let k = 0; k < x.length; ++k) {
                const f = frecuencia[k];
                n += f;
                sumX += x[k] * f;
                sumX2 += x[k] * x[k] * f;
            }
        } else {
            n = x.length;
            for (let k = 0; k < n; ++k) {
                sumX += x[k];
                sumX2 += x[k] * x[k];
            }
        }

        const mean = sumX / n;
        let sumSqDev = 0;
        if (usaFreq) {
            for (let k = 0; k < x.length; ++k) {
                sumSqDev += frecuencia[k] * Math.pow(x[k] - mean, 2);
            }
        } else {
            for (let k = 0; k < n; ++k) {
                sumSqDev += Math.pow(x[k] - mean, 2);
            }
        }

        const varPop = sumSqDev / n;
        const sigma = Math.sqrt(varPop);
        const varSample = n > 1 ? sumSqDev / (n - 1) : NaN;
        const sx = n > 1 ? Math.sqrt(varSample) : NaN;

        // Expandir datos para cuartiles consistentes con stat.Cuartiles
        let expanded = [];
        if (usaFreq) {
            for (let k = 0; k < x.length; ++k) {
                for (let j = 0; j < frecuencia[k]; ++j) expanded.push(x[k]);
            }
        } else {
            expanded = [...x];
        }

        const [min, q1, median, q3, max] = this.Cuartiles(expanded);
        const range = max - min;
        const iqr = q3 - q1;
        const lowerFence = q1 - 1.5 * iqr;
        const upperFence = q3 + 1.5 * iqr;
        const outliers = expanded.filter(v => v < lowerFence || v > upperFence);
        const [, , mode] = this.medTendenciaCentral(x, usaFreq ? frecuencia : []);

        return {
            n, mean, sumX, sumX2,
            sx, sigma, varPop, varSample,
            min, q1, median, q3, max,
            range, iqr, lowerFence, upperFence, outliers, mode
        };
    },
    '1varStatTesting'() {
        const tol = 1e-9;
        const eq = (a, b) => Math.abs(a - b) < tol;
        const casos = [
            {
                nombre: 'n % 4 === 0 (par, n=8)',
                x: [2, 4, 6, 8, 10, 12, 14, 16],
                frec: [],
                esperado: { min: 2, q1: 5, median: 9, q3: 13, max: 16 }
            },
            {
                nombre: 'n % 4 === 1 (impar, n=5, ex12)',
                x: [3, 12, 8, 15, 7],
                frec: [],
                esperado: { min: 3, q1: 5, median: 8, q3: 13.5, max: 15 }
            },
            {
                nombre: 'n % 4 === 2 (par, n=6 - caso bug)',
                x: [1, 2, 3, 4, 5, 6],
                frec: [],
                esperado: { min: 1, q1: 2, median: 3.5, q3: 5, max: 6 }
            },
            {
                nombre: 'n % 4 === 2 (par desordenado, n=10)',
                x: [19, 3, 11, 7, 15, 5, 13, 9, 17, 1],
                frec: [],
                esperado: { min: 1, q1: 5, median: 10, q3: 15, max: 19 }
            },
            {
                nombre: 'n % 4 === 3 (impar, n=7)',
                x: [3, 5, 7, 8, 11, 13, 15],
                frec: [],
                esperado: { min: 3, q1: 5, median: 8, q3: 13, max: 15 }
            },
            {
                nombre: 'Outliers (ex9, n=20)',
                x: [3, 7, 8, 8, 5, 9, 10, 12, 14, 7, 1, 3, 8, 16, 8, 6, 9, 10, 13, 7],
                frec: [],
                esperado: { min: 1, q1: 6.5, median: 8, q3: 10, max: 16 }
            },
            {
                nombre: 'Datos agrupados (ex13, n=80)',
                x: [4.5, 14.5, 24.5, 34.5, 44.5, 54.5, 64.5, 74.5, 84.5, 94.5],
                frec: [1, 1, 2, 4, 11, 16, 24, 13, 6, 2],
                esperado: { min: 4.5, q1: 54.5, median: 64.5, q3: 74.5, max: 94.5 }
            },
            {
                nombre: 'Caso borde (n=2)',
                x: [10, 20],
                frec: [],
                esperado: { min: 10, q1: 10, median: 15, q3: 20, max: 20 }
            },
            {
                nombre: 'Caso borde (n=3)',
                x: [10, 20, 30],
                frec: [],
                esperado: { min: 10, q1: 10, median: 20, q3: 30, max: 30 }
            }
        ];

        const resultados = casos.map(c => {
            const res = this['1varStat'](c.x, c.frec);
            const ok = eq(res.min, c.esperado.min)
                && eq(res.q1, c.esperado.q1)
                && eq(res.median, c.esperado.median)
                && eq(res.q3, c.esperado.q3)
                && eq(res.max, c.esperado.max);
            return {
                nombre: c.nombre,
                rawX: c.x,
                rawFrec: c.frec,
                n: res.n,
                esperado: c.esperado,
                obtenido: {
                    min: res.min,
                    q1: res.q1,
                    median: res.median,
                    q3: res.q3,
                    max: res.max,
                    iqr: res.iqr
                },
                estado: ok ? 'PASS' : 'FAIL'
            };
        });

        const passed = resultados.filter(r => r.estado === 'PASS').length;
        console.log(`1varStatTesting: ${passed}/${resultados.length} pruebas pasaron`);
        console.table(resultados.map(r => ({
            Caso: r.nombre,
            n: r.n,
            'Q1 esp': r.esperado.q1,
            'Q1 obt': r.obtenido.q1,
            'Med esp': r.esperado.median,
            'Med obt': r.obtenido.median,
            'Q3 esp': r.esperado.q3,
            'Q3 obt': r.obtenido.q3,
            Estado: r.estado
        })));
        return resultados;
    },
    medTendenciaCentral(x, frecuencia = []) {
        //Calcular la media, mediana y moda
        if (frecuencia.length == x.length) {
            let n = 0
            for (let k = 0; k < frecuencia.length; ++k) n += frecuencia[k]
            //Media
            let mean = 0
            for (let k = 0; k < x.length; ++k) mean += x[k] * frecuencia[k]
            mean /= n
            //Mediana
            let cumFreq = []
            for (let k = 0; k < frecuencia.length; ++k) cumFreq[k] = frecuencia[k]
            for (let k = 1; k < frecuencia.length; ++k) cumFreq[k] += cumFreq[k - 1]
            let median
            if (n % 2 == 0) {
                let pos1 = n / 2
                let pos2 = n / 2 + 1
                for (let k = 0; k < cumFreq.length; ++k) {
                    const prev = k === 0 ? 0 : cumFreq[k - 1]
                    if (cumFreq[k] >= pos1 && prev < pos1) median = x[k]
                }
                for (let k = 0; k < cumFreq.length; ++k) {
                    const prev = k === 0 ? 0 : cumFreq[k - 1]
                    if (cumFreq[k] >= pos2 && prev < pos2) median = (median + x[k]) / 2
                }
            } else {
                let pos = (n + 1) / 2
                for (let k = 0; k < cumFreq.length; ++k) {
                    const prev = k === 0 ? 0 : cumFreq[k - 1]
                    if (cumFreq[k] >= pos && prev < pos) median = x[k]
                }
            }
            //Moda
            let maxFreq = Math.max(...frecuencia)
            let moda = []
            for (let k = 0; k < frecuencia.length; ++k) {
                if (frecuencia[k] == maxFreq) moda.push(x[k])
            }
            return [mean, median, moda]
        } else {
            // Calcular la media, mediana y moda sin frecuencias
            let n = x.length;
            let mean = this.mean(x);
            let sorted = [...x].sort((a, b) => a - b);
            let median;
            if (n % 2 === 0) {
                median = (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
            } else {
                median = sorted[Math.floor(n / 2)];
            }
            // Moda
            let count = {};
            for (let i = 0; i < x.length; i++) {
                count[x[i]] = (count[x[i]] || 0) + 1;
            }
            let maxCount = Math.max(...Object.values(count));
            let moda = Object.keys(count).filter(key => count[key] === maxCount).map(Number);

            return [mean, median, moda];
        }
    },
    factorial(n) {
        if (n < 0) return undefined;
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) result *= i;
        return result;
    },
    nCr(n, r) {
        if (r < 0 || r > n) return 0;
        return this.factorial(n) / (this.factorial(r) * this.factorial(n - r));
    },
    binomialpdf(n, p, k) {
        return this.nCr(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
    },
    binomialcdf(n, p, k) {
        let sum = 0;
        for (let i = 0; i <= k; i++) {
            sum += this.binomialpdf(n, p, i);
        }
        return sum;
    },
    binomialcdf_R(n, p, min_k, max_k) {
        let sum = 0;
        for (let i = min_k; i <= max_k; i++) {
            sum += this.binomialpdf(n, p, i);
        }
        return sum;
    },
    normalcdf(lower, upper, mu, sigma) {
        function erf(x) {
            var sign = (x >= 0) ? 1 : -1;
            x = Math.abs(x);
            var a1 = 0.254829592;
            var a2 = -0.284496736;
            var a3 = 1.421413741;
            var a4 = -1.453152027;
            var a5 = 1.061405429;
            var p = 0.3275911;
            var t = 1.0 / (1.0 + p * x);
            var y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
            return sign * y;
        }
        const z1 = (lower - mu) / (sigma * Math.sqrt(2));
        const z2 = (upper - mu) / (sigma * Math.sqrt(2));
        return 0.5 * (erf(z2) - erf(z1));
    },
    invNorm(area, mu, sigma) {
        function rational_approximation(t) {
            const c = [2.515517, 0.802853, 0.010328];
            const d = [1.432788, 0.189269, 0.001308];
            return t - ((c[2] * t + c[1]) * t + c[0]) / (((d[2] * t + d[1]) * t + d[0]) * t + 1.0);
        }
        let p = area;
        if (p < 0.5) {
            return mu - sigma * rational_approximation(Math.sqrt(-2.0 * Math.log(p)));
        } else {
            return mu + sigma * rational_approximation(Math.sqrt(-2.0 * Math.log(1.0 - p)));
        }
    },
    chiCuadrada(observed, expected) {
        let chi2 = 0;
        for (let i = 0; i < observed.length; i++) {
            for (let j = 0; j < observed[i].length; j++) {
                const O = observed[i][j];
                const E = expected[i][j];
                chi2 += Math.pow(O - E, 2) / E;
            }
        }
        return chi2;
    },
    Cuartiles(data) {
        const sorted = [...data].sort((a, b) => a - b);
        const n = sorted.length;
        if (n === 0) return [NaN, NaN, NaN, NaN, NaN];
        if (n === 1) return [sorted[0], sorted[0], sorted[0], sorted[0], sorted[0]];

        const mediana = (arr) => {
            const m = Math.floor(arr.length / 2);
            return arr.length % 2 === 0
                ? (arr[m - 1] + arr[m]) / 2
                : arr[m];
        };

        const mid = Math.floor(n / 2);
        const lower = sorted.slice(0, mid);
        const upper = n % 2 === 0 ? sorted.slice(mid) : sorted.slice(mid + 1);

        return [sorted[0], mediana(lower), mediana(sorted), mediana(upper), sorted[n - 1]];
    },
    two_sampTTest(arg1, arg2, arg3, arg4 = false, S2_, n2_, H1_, pooled_ = false) {
        /*
```javascript
        sintaxis
        two_sampTTest(datos1, datos2, H1, pooled)
        two_sampTTest(media1, sd1, n1, media2, sd2, n2, H1, pooled)
```

        */
        let mean1, sd1, n1, mean2, sd2, n2, H1, pooled;
        if (Array.isArray(arg1) && Array.isArray(arg2)) {
            let sum1 = 0, sum2 = 0;
            n1 = arg1.length;
            n2 = arg2.length;

            for (let i = 0; i < n1; i++) sum1 += arg1[i];
            for (let i = 0; i < n2; i++) sum2 += arg2[i];

            mean1 = sum1 / n1;
            mean2 = sum2 / n2;

            let S1 = 0, S2 = 0;
            for (let i = 0; i < arg1.length; i++) S1 += Math.pow(arg1[i] - mean1, 2);
            for (let i = 0; i < arg2.length; i++) S2 += Math.pow(arg2[i] - mean2, 2);
            sd1 = Math.sqrt(S1 / (arg1.length - 1));
            sd2 = Math.sqrt(S2 / (arg2.length - 1));

            pooled = arg4;
            H1 = arg3;

        } else {
            mean1 = arg1;
            sd1 = arg2;
            n1 = arg3;
            mean2 = arg4;
            sd2 = S2_;
            n2 = n2_;
            H1 = H1_;
            pooled = pooled_;
        }

        //Vamos a desplegar los datos estadísticos 
        //console.log(`mean=${mean1}, sd=${sd1}, n=${n1}`);
        //console.log(`mean=${mean2}, sd=${sd2}, n=${n2}`);
        //console.log(`pooled=${pooled}, H1 ${H1}`);
        let t, p_value, df
        if (pooled) {
            const sp = ((n1 - 1) * sd1 ** 2 + (n2 - 1) * sd2 ** 2) / (n1 + n2 - 2);
            t = (mean1 - mean2) / Math.sqrt(sp * (1 / n1 + 1 / n2));
            df = n1 + n2 - 2
            //console.log(`t=${t}`);
            //console.log(`df=${df}`);
        } else {
            t = (mean1 - mean2) / Math.sqrt(sd1 ** 2 / n1 + sd2 ** 2 / n2);
            df = (sd1 ** 2 / n1 + sd2 ** 2 / n2) ** 2 / ((sd1 ** 2 / n1) ** 2 / (n1 - 1) + (sd2 ** 2 / n2) ** 2 / (n2 - 1));
            //console.log(`t=${t}`);
            //console.log(`df=${df}`);
        }
        if (H1 === '<') {
            p_value = jStat.studentt.cdf(t, df)
        } else if (H1 === '>') {
            p_value = jStat.studentt.cdf(Math.abs(t), df)
        } else {
            p_value = 2 * (1 - jStat.studentt.cdf(Math.abs(t), df));
        }
        //console.log(`p_value=${p_value}`);
        return [t, p_value, df]



    },
    t_test(mu0, dataMean, datasd = 0, datan, dataH1 = 0) {
        /*
        sintaxis
        t_test(mu0,muestra,H1)//muestra es un arreglo de datos
        t_test(mu0,mean,sd,n,H1)
        0: H1: mu > mu0
        1: H1: mu < mu0
        2: H1: mu != mu0
        */

        function gammafn(n) {
            function gammaEntero(n) {
                if (n === 1) return 1;
                let result = 1;
                for (let i = 1; i < n; i++) {
                    result *= i;
                }
                return result;
            }
            function gammaFraccion(m) {//solo es para entero + 1/2
                const n = Math.floor(m);
                let result = 1
                for (let i = 1; i <= n; i++) {
                    result *= (n + i) / 4;
                }
                return result * Math.sqrt(Math.PI);
            }
            if (Number.isInteger(n)) {
                return gammaEntero(n);
            } else {
                return gammaFraccion(n);
            }
        }



        function f(t) {
            return Math.pow(1 + t * t / v, -(v + 1) / 2);
        }

        function simpsonComposite(f, t) {
            const n = Math.round(Math.abs(t / 0.01)) * 3
            const h = t / n;
            let sum = f(0) + f(t);

            for (let i = 1; i < n; i++) {
                const x = i * h;
                sum += (i % 3 === 0) ? 2 * f(x) : 3 * f(x);
            }

            return ((3 * h / 8) * sum) * gammafn((v + 1) / 2) / (Math.sqrt(v * Math.PI) * gammafn(v / 2));
        }

        // empieza el test'
        let mean, sd, n, H1;
        if (Array.isArray(dataMean)) {
            let sum = 0
            for (let i = 0; i < dataMean.length; i++) sum += dataMean[i];

            mean = sum / dataMean.length;
            const variance = dataMean.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / (dataMean.length - 1);
            sd = Math.sqrt(variance);
            n = dataMean.length;
            H1 = datasd;
        } else {
            mean = dataMean;
            sd = datasd;
            n = datan;
            H1 = dataH1;
        }




        const t = (mean - mu0) / (sd / Math.sqrt(n));
        const v = n - 1;
        let area, pvalue

        if (H1 == 0) {// H1: mu > mu0
            area = simpsonComposite(f, t);
            pvalue = 0.5 - area;
        } else if (H1 == 1) {// H1: mu < mu0
            area = simpsonComposite(f, -t);
            pvalue = 0.5 - area;
        } else if (H1 == 2) {// H1: mu != mu0
            area = simpsonComposite(f, Math.abs(t));
            pvalue = 2 * (0.5 - area);
        }

        //console.log(`Integral de f(${t}) a \\infty = ${pvalue}`);
        return [t, pvalue]
    },

}
//Hacer el método del trapecio con estructura como ans={n: n, y:y, x:x ...}
export function metTrapecio(a, b, n, fun) {
    const h = (b - a) / n
    const x = linspace(a, b, n + 1)
    let y

    if (Array.isArray(fun)) y = poli.evalM(fun, x)
    else y = evaluar(fun, x)

    let A = (y[0] + y[y.length - 1]) / 2
    for (let i = 1; i < y.length - 1; i++) A += y[i];
    A *= h

    return { x: x, y: y, A: A, h: h }
}
export function polyToShiftedLatex(coefs, a, variable = 'h') {
        let str = "";
        let n = coefs.length - 1;
        let base = a >= 0 ? `(${a}+${variable})` : `(${a}${variable})`; // Ej: (3+h)
        
        for (let i = 0; i <= n; i++) {
            let coef = coefs[i];
            if (coef === 0) continue;
            
            let power = n - i;
            let term = "";
            
            if (coef > 0 && str !== "") term += "+";
            else if (coef < 0) term += "-";
            
            let absCoef = Math.abs(coef);
            if (absCoef !== 1 || power === 0) term += absCoef;
            
            if (power === 1) term += base;
            else if (power > 1) term += `${base}^{${power}}`;
            
            str += term;
        }
        return str;
    }
export function shiftPolynomial(coefs, a) {
        let res = [...coefs]; // Hacemos una copia del arreglo original
        let n = res.length;
        
        // Algoritmo de división sintética iterativa
        for (let i = 0; i < n; i++) {
            for (let j = 1; j < n - i; j++) {
                res[j] = res[j] + a * res[j - 1];
            }
        }
        return res;
    }
export function conv(a1, a2) {
    //Funciona de la misma manera que conv de matlab/octave
    let result = [];
    a1.forEach(function (a, i) {
        a2.forEach(function (b, j) {
            result[i + j] = (result[i + j] || 0) + a * b;
        });
    });
    return result;
}

export function fraccion(a, b, signoAbajo = false) {
    if (b == 0) {
        return `${a < 0 ? '-' : ''}\\infty`
    } else if (a == 0) {
        return 0
    }
    let den = simplify_frac([a, b])
    if (Math.abs(den[1]) == 1) {
        return den[0] * den[1]
    }

    if (!signoAbajo) {
        const sig = den[1] < 0 ? -1 : 1
        const denominador = `${sig * den[0]}`
        const numerador = `${sig * den[1]}`
        if (denominador.length === 1 && numerador.length == 1) {
            return `\\frac${denominador}${numerador}`
        }
        return `\\frac{${sig * den[0]}}{${sig * den[1]}}`
    } else {
        const sig = den[0] * den[1] < 0 ? '-' : ''
        const denominador = `${Math.abs(den[0])}`
        const numerador = `${Math.abs(den[1])}`
        if (denominador.length === 1 && numerador.length == 1) {
            return `${sig}\\frac${denominador}${numerador}`
        }
        return `${sig}\\frac{${Math.abs(den[0])}}{${Math.abs(den[1])}}`
    }

}
export function simplify_frac(a) {
    /* [5,3] <- simplify_frac([10,6]) solo dos valores*/
    let mcd = mcd_new(a[0], a[1])
    mcd *= mcd * a[1] < 0 ? -1 : 1
    return [a[0] / mcd, a[1] / mcd]
}
function mcd_new(a, b) {
    if (b === 0) return a;
    return mcd_new(b, a % b);
}
export function linspace(x_min, x_max, n = 100) {
    const x = []
    const h = (x_max - x_min) / (n - 1)
    for (let k = 0; k < n; ++k) x.push(x_min + k * h)
    return x
}
export function evaluar(expresion, X) {
    const y = []
    X.forEach((x) => {
        y.push(eval(expresion));
    });
    return y
}
export const graph = {
    tick(vmin, vmax, step) {
        /*
        Ejemplo
        graph.tick(10,20,3)
        */
        console.log(vmin, vmax, step)
        let list = [Math.floor(vmin / step) * step]
        console.log(list)
        while (list[list.length - 1] + step <= vmax) {
            list.push(list[list.length - 1] + step)
        }
        return list
    },

}
export function NotacionCientifica(num) {
    let numInSciNot = {};
    [numInSciNot.coefficient, numInSciNot.exponent] = num.toExponential().split('e').map(item => Number(item));
    const q = numInSciNot.exponent.toString()
    return `${(numInSciNot.coefficient).toFixed(2)}\\times10^${q.length > 1 ? '{' : ''}${numInSciNot.exponent}${q.length > 1 ? '}' : ''}`
}
export function interpolate_mono(xs, ys) {
    let i, length = xs.length;
    if (length != ys.length) { throw 'Need an equal count of xs and ys.'; }
    if (length === 0) { return function (x) { return 0; }; }
    if (length === 1) {
        let result = +ys[0];
        return function (x) { return result; };
    }
    let indexes = [];
    for (i = 0; i < length; i++) { indexes.push(i); }
    indexes.sort(function (a, b) { return xs[a] < xs[b] ? -1 : 1; });
    let oldXs = xs, oldYs = ys;
    xs = []; ys = [];
    for (i = 0; i < length; i++) { xs.push(+oldXs[indexes[i]]); ys.push(+oldYs[indexes[i]]); }
    let dys = [], dxs = [], ms = [];
    for (i = 0; i < length - 1; i++) {
        let dx = xs[i + 1] - xs[i], dy = ys[i + 1] - ys[i];
        dxs.push(dx); dys.push(dy); ms.push(dy / dx);
    }
    let c1s = [ms[0]];
    for (i = 0; i < dxs.length - 1; i++) {
        let m = ms[i], mNext = ms[i + 1];
        if (m * mNext <= 0) {
            c1s.push(0);
        } else {
            let dx = dxs[i], dxNext = dxs[i + 1], common = dx + dxNext;
            c1s.push(3 * common / ((common + dxNext) / m + (common + dx) / mNext));
        }
    }
    c1s.push(ms[ms.length - 1]);
    let c2s = [], c3s = [];
    for (i = 0; i < c1s.length - 1; i++) {
        let c1 = c1s[i], m = ms[i], invDx = 1 / dxs[i], common = c1 + c1s[i + 1] - m - m;
        c2s.push((m - c1 - common) * invDx); c3s.push(common * invDx * invDx);
    }

    return function (x) {
        let i = xs.length - 1;
        if (x == xs[i]) { return ys[i]; }
        let low = 0, mid, high = c3s.length - 1;
        while (low <= high) {
            mid = Math.floor(0.5 * (low + high));
            let xHere = xs[mid];
            if (xHere < x) { low = mid + 1; }
            else if (xHere > x) { high = mid - 1; }
            else { return ys[mid]; }
        }
        i = Math.max(0, high);
        const diff = x - xs[i], diffSq = diff * diff;
        return ys[i] + c1s[i] * diff + c2s[i] * diffSq + c3s[i] * diff * diffSq;
    };
}
/*
export function financiera(N, I, PV, PMT, FV, PY, CY) {//Versión 1
    
    //Inspirada en la función financiera de TI-84 CE
    //N: Número de periodos
    //I: Tasa de interés
    //PV: Valor presente
    //FV: Valor futuro
    //PY: Pago anual
    /CY: Pago por periodo

    //Para calcular una variable se debe poner como null
    //e.g. tlacu.MatFinanciera.NM(12,10,-1000,null,2,2) para calcular el FV
    
    if (PMT == 0 && PY == CY) {
        if (N == null) {
            return Math.log(FV / PV) / Math.log(1 + I / (100 * CY));
        } else if (I == null) {
            return ((FV / PV) ** (1 / N) - 1) * 100 * CY;
        } else if (PV == null) {
            PV = FV / ((1 + I / (100 * CY)) ** N);
            return PV;
        } else if (FV == null) {
            FV = PV * ((1 + I / (100 * CY)) ** N);
            return FV;
        } else {
            return "No implementado 84258";
        }
    } else {
        return "No implementado 869"
    }


}*/
// Función TVM Solver completa (TI-84 Finance Solver)
// Convención estándar:
// PV, PMT, FV respetan los flujos de efectivo (salidas = negativo, entradas = positivo).
// Ecuación base: PV*(1+i)^N + PMT*(1+i*BGN)*(( (1+i)^N - 1 ) / i) + FV = 0
export function financiera(N, I, PV, PMT, FV, PY, CY, BGN = 0) {
  if (I === null) {
    // Resolver tasa nominal anual I% usando Newton-Raphson
    let r = 0.05 / CY; // Estimación inicial periódica
    for (let iter = 0; iter < 100; iter++) {
      let comp = Math.pow(1 + r, N);
      let factor = 1 + (BGN ? r : 0);
      let geom = (comp - 1) / r;
      let dgeom = (N * Math.pow(1 + r, N - 1) * r - (comp - 1)) / (r * r);
      let f = PV * comp + PMT * factor * geom + FV;
      let df = PV * N * Math.pow(1 + r, N - 1) + PMT * ((BGN ? 1 : 0) * geom + factor * dgeom);
      
      let rNext = r - f / df;
      if (Math.abs(rNext - r) < 1e-12) {
        return rNext * 100 * CY;
      }
      r = rNext;
    }
    return r * 100 * CY;
  }

  let i;
  if (PY !== CY) {
    const rCY = (I / 100) / CY;
    i = Math.pow(1 + rCY, CY / PY) - 1;
  } else {
    i = (I / 100) / CY;
  }

  const factor = 1 + (BGN ? i : 0);

  if (FV === null) {
    if (Math.abs(i) < 1e-12) return -(PV + PMT * N);
    const comp = Math.pow(1 + i, N);
    return -(PV * comp + PMT * factor * ((comp - 1) / i));
  }

  if (PV === null) {
    if (Math.abs(i) < 1e-12) return -(FV + PMT * N);
    const comp = Math.pow(1 + i, N);
    return -(FV + PMT * factor * ((comp - 1) / i)) / comp;
  }

  if (PMT === null) {
    if (Math.abs(i) < 1e-12) return -(PV + FV) / N;
    const comp = Math.pow(1 + i, N);
    return -(PV * comp + FV) / (factor * ((comp - 1) / i));
  }

  if (N === null) {
    if (Math.abs(i) < 1e-12) return -(PV + FV) / PMT;
    const num = PMT * factor - FV * i;
    const den = PV * i + PMT * factor;
    return Math.log(num / den) / Math.log(1 + i);
  }

  return "Error parámetros";
}
export function cs(num, precision = 3) {
    /*
    sintaxis cs(numero, cifras significativas)
    */
    let num2 = Math.abs(num)
    const maxP10 = Math.ceil(Math.log10(num2))
    const minP10 = maxP10 - precision
    //if(precision==3) console.log(`min: ${minP10}`)
    if (minP10 >= 0) {
        num2 = Number(num.toPrecision(precision))
        return num2.toString()
    } else return num.toFixed(-minP10)
}
export function unsortArray(b) {
    let a = b
    a.sort(function () { return 0.5 - Math.random() });
    return a
}
export function TipoRelacionesDiagAsig(tipo, DI = [[1, 2, 3, 4, 5], [1, 2, 3, 4, 5]], size = [240, 150]) {

    const n = [DI[0].length, DI[1].length]
    let Asignationx = [], Asignationy = [], Relation = []

    switch (tipo) {
        case 'RS':
            let noRepeat
            for (let k = 0; k < n[0]; ++k) {
                do {
                    Relation.push([k, Math.floor(Math.random() * n[1])])
                } while (Math.random() < 0.2)
            }
            do {
                noRepeat = [Math.floor(Math.random() * n[0]), Math.floor(Math.random() * n[1])]
            } while (noRepeat[1] == Relation[noRepeat[0]][1])
            Relation.push(noRepeat)
            break
        case 'RNS':
            const ElEmpty = Math.floor(Math.random() * n[0])
            let ElRep, NoRepeat, dummy

            do {
                for (let k = 0; k < n[0]; ++k) {
                    if (k != ElEmpty) {
                        if (Math.random() < 0.8) {
                            Relation.push([Math.floor(Math.random() * n[0]),
                            Math.floor(Math.random() * n[1])])
                        }
                    }
                }
            } while (Relation.length == 0)
            ElRep = Math.floor(Math.random() * Relation.length)
            do {
                dummy = Math.floor(Math.random() * n[1])
            } while (Relation[ElRep][1] == dummy)
            Relation.push([Relation[ElRep][0], dummy])
            break
        case 'FB':
            if (n[0] > n[1]) {
                alert('No es posible hacer una función biyectiva con x=' + DI[0] + ' y=' + DI[1])
            }

            for (let k = 0; k < n[0]; ++k) Asignationy.push(k)
            Asignationy = unsortArray(Asignationy)
            for (let k = 0; k < n[0]; ++k) Relation.push([k, Asignationy[k]])
            break
        case 'FSNI':
            if (n[0] > n[1]) {
                alert('Verifica las condiciones para hacer una FSNI con x=' + DI[0] + ' y=' + DI[1])
            }
            for (let k = 0; k < n[0]; ++k) {
                Asignationy.push(k)
                Asignationx.push(k)
            }
            Asignationy = unsortArray(Asignationy)
            Asignationx = unsortArray(Asignationx)
            const dummyFSNI = Math.ceil(Math.random() * (n[0] - 1))
            for (let k = 0; k < n[0]; ++k) {
                if (k < dummyFSNI) Relation.push([Asignationx[k], Asignationy[k]])
                else Relation.push([Asignationx[k], Asignationy[Math.floor(Math.random() * (n[0] - dummyFSNI))]])
            }
            break
        case 'FNSNI':
            if (n[0] > n[1]) {
                alert('Verifica las condiciones para FNSNI con x=' + DI[0] + ' y=' + DI[1])
            }
            const dummyFNSNI = [Math.ceil(Math.random() * (n[0] - 3)) + 2]
            do {
                dummyFNSNI[1] = Math.ceil(Math.random() * (dummyFNSNI[0] - 1))
            } while (dummyFNSNI[1] < 1)
            for (let k = 0; k < n[0]; ++k) {
                Asignationy.push(k)
                Asignationx.push(k)
            }

            Asignationy = unsortArray(Asignationy)
            Asignationx = unsortArray(Asignationx)
            Asignationx = Asignationx.slice(0, dummyFNSNI[0])
            Asignationy = Asignationy.slice(0, dummyFNSNI[0])
            for (let k = 0; k < dummyFNSNI[0]; ++k) {
                if (k < dummyFNSNI[1]) Relation.push([Asignationx[k], Asignationy[k]])
                else Relation.push([Asignationx[k],
                Asignationy[Math.floor(Math.random() * dummyFNSNI[1])]
                ])
            }
            break
        case 'FNSI':
            if (n[0] > n[1]) {
                alert('Verifica las condiciones para FNSI con x=' + DI[0] + ' y=' + DI[1])
            }
            const dummyFNSI = Math.ceil(Math.random() * (n[0] - 3)) + 2

            for (let k = 0; k < n[0]; ++k) {
                Asignationy.push(k)
                Asignationx.push(k)
            }

            Asignationy = unsortArray(Asignationy)
            Asignationx = unsortArray(Asignationx)
            Asignationx = Asignationx.slice(0, dummyFNSI)
            Asignationy = Asignationy.slice(0, dummyFNSI)
            for (let k = 0; k < dummyFNSI; ++k) {
                Relation.push([Asignationx[k], Asignationy[k]])
            }
            break
    }
    return diagramaAsignacion([DI[0], DI[1], Relation], size)
}

export function diagramaAsignacion(txtElem, size = [480, 300]) {
    /*Ejemplo
    diagramaAsignacion([	[9,5,8,7,4,6],
                            ['a','e','w'],
                            [[0,0],[0,1],[2,2]] ],
                            [480,300])
    */
    let svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
    svg.setAttribute('width', size[0])
    svg.setAttribute('height', size[1])
    //Vamos a definir las flechas
    let def = document.createElementNS("http://www.w3.org/2000/svg", "defs")
    let marker = document.createElementNS("http://www.w3.org/2000/svg", "marker")
    marker.setAttribute('id', 'head')
    marker.setAttribute('orient', 'auto')
    marker.setAttribute('markerWidth', 3)
    marker.setAttribute('markerHeight', 4)
    marker.setAttribute('refX', 0.1)
    marker.setAttribute('refY', 2)
    let path = document.createElementNS("http://www.w3.org/2000/svg", "path")
    path.setAttribute('d', 'M0,0 V4 L2,2 Z')
    path.setAttribute('fill', 'gray')
    marker.appendChild(path)
    def.appendChild(marker)
    svg.appendChild(def)


    let ellipse = document.createElementNS("http://www.w3.org/2000/svg", "ellipse")
    ellipse.setAttribute('rx', (size[0] / 4 - 5) * .8)
    ellipse.setAttribute('ry', size[1] / 2 - 10)
    ellipse.setAttribute('cx', size[0] * 0.20)
    ellipse.setAttribute('cy', size[1] * 0.5)
    ellipse.setAttribute('fill', 'none')
    ellipse.setAttribute('stroke', 'blue')
    ellipse.setAttribute('stroke-width', 3)
    svg.appendChild(ellipse)
    ellipse = document.createElementNS("http://www.w3.org/2000/svg", "ellipse")
    ellipse.setAttribute('rx', (size[0] / 4 - 5) * .8)
    ellipse.setAttribute('ry', size[1] / 2 - 10)
    ellipse.setAttribute('cx', size[0] * 0.80)
    ellipse.setAttribute('cy', size[1] * 0.5)
    ellipse.setAttribute('fill', 'none')
    ellipse.setAttribute('stroke', 'blue')
    ellipse.setAttribute('stroke-width', 3)
    svg.appendChild(ellipse)

    // Aqui van las flechas
    let a = size[0] * 0.1
    let b = size[1] * 0.9
    let D = [(b - a) / (txtElem[0].length - 1), (b - a) / (txtElem[1].length - 1)]
    for (let k = 0; k < txtElem[2].length; ++k) {

        path = document.createElementNS("http://www.w3.org/2000/svg", "path")
        path.setAttribute('stroke', 'gray')
        path.setAttribute('marker-end', 'url(#head)')
        path.setAttribute('stroke-width', '3')
        path.setAttribute('fill', 'none')
        path.setAttribute('d', 'M' + (size[0] * 0.20 + 10) + ',' + (a + txtElem[2][k][0] * D[0]) + ', ' + (size[0] * 0.80 - 10) + ',' + (a + txtElem[2][k][1] * D[1]))
        svg.appendChild(path)
    }

    D = (b - a) / (txtElem[0].length - 1)
    let txt
    for (let k = 0; k < txtElem[0].length; ++k) {
        txt = document.createElementNS("http://www.w3.org/2000/svg", "text")
        txt.setAttribute('stroke', 'black')
        txt.setAttribute('x', size[0] * 0.20)
        txt.setAttribute('y', a + k * D)
        txt.setAttribute("text-anchor", "middle")
        txt.setAttribute("alignment-baseline", "middle")
        txt.textContent = txtElem[0][k]
        svg.appendChild(txt)
    }

    D = (b - a) / (txtElem[1].length - 1)
    for (let k = 0; k < txtElem[1].length; ++k) {
        txt = document.createElementNS("http://www.w3.org/2000/svg", "text")
        txt.setAttribute('stroke', 'black')
        txt.setAttribute('x', size[0] * 0.80)
        txt.setAttribute('y', a + k * D)
        txt.setAttribute("text-anchor", "middle")
        txt.setAttribute("alignment-baseline", "middle")
        txt.textContent = txtElem[1][k]
        svg.appendChild(txt)
    }
    let center = document.createElement('div')
    //center.style.textAlign = "center";
    center.appendChild(svg)
    return center.outerHTML
}

export function tipoRelacion(tipo, DI = [[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5], [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]]) {

    const n = [DI[0].length, DI[1].length]
    let Asignationx = [], Asignationy = [], Relation = []

    switch (tipo) {
        case 'RS':
            let noRepeat
            for (let k = 0; k < n[0]; ++k) {
                do {
                    Relation.push([k, Math.floor(Math.random() * n[1])])
                } while (Math.random() < 0.2)
            }
            do {
                noRepeat = [Math.floor(Math.random() * n[0]), Math.floor(Math.random() * n[1])]
            } while (noRepeat[1] == Relation[noRepeat[0]][1])
            Relation.push(noRepeat)
            break
        case 'RNS':
            const ElEmpty = Math.floor(Math.random() * n[0])
            let ElRep, NoRepeat, dummy

            do {
                for (let k = 0; k < n[0]; ++k) {
                    if (k != ElEmpty) {
                        if (Math.random() < 0.8) {
                            Relation.push([Math.floor(Math.random() * n[0]),
                            Math.floor(Math.random() * n[1])])
                        }
                    }
                }
            } while (Relation.length == 0)
            ElRep = Math.floor(Math.random() * Relation.length)
            do {
                dummy = Math.floor(Math.random() * n[1])
            } while (Relation[ElRep][1] == dummy)
            Relation.push([Relation[ElRep][0], dummy])
            break
        case 'FB':
            if (n[0] > n[1]) {
                alert('No es posible hacer una función biyectiva con x=' + DI[0] + ' y=' + DI[1])
            }

            for (let k = 0; k < n[0]; ++k) Asignationy.push(k)
            Asignationy = unsortArray(Asignationy)
            for (let k = 0; k < n[0]; ++k) Relation.push([k, Asignationy[k]])
            break
        case 'FSNI':
            if (n[0] > n[1]) {
                alert('Verifica las condiciones para hacer una FSNI con x=' + DI[0] + ' y=' + DI[1])
            }
            for (let k = 0; k < n[0]; ++k) {
                Asignationy.push(k)
                Asignationx.push(k)
            }
            Asignationy = unsortArray(Asignationy)
            Asignationx = unsortArray(Asignationx)
            const dummyFSNI = Math.ceil(Math.random() * (n[0] - 1))
            for (let k = 0; k < n[0]; ++k) {
                if (k < dummyFSNI) Relation.push([Asignationx[k], Asignationy[k]])
                else Relation.push([Asignationx[k], Asignationy[Math.floor(Math.random() * (n[0] - dummyFSNI))]])
            }
            break
        case 'FNSNI':
            if (n[0] > n[1]) {
                alert('Verifica las condiciones para FNSNI con x=' + DI[0] + ' y=' + DI[1])
            }
            const dummyFNSNI = [Math.ceil(Math.random() * (n[0] - 3)) + 2]
            do {
                dummyFNSNI[1] = Math.ceil(Math.random() * (dummyFNSNI[0] - 1))
            } while (dummyFNSNI[1] < 1)
            for (let k = 0; k < n[0]; ++k) {
                Asignationy.push(k)
                Asignationx.push(k)
            }

            Asignationy = unsortArray(Asignationy)
            Asignationx = unsortArray(Asignationx)
            Asignationx = Asignationx.slice(0, dummyFNSNI[0])
            Asignationy = Asignationy.slice(0, dummyFNSNI[0])
            for (let k = 0; k < dummyFNSNI[0]; ++k) {
                if (k < dummyFNSNI[1]) Relation.push([Asignationx[k], Asignationy[k]])
                else Relation.push([Asignationx[k],
                Asignationy[Math.floor(Math.random() * dummyFNSNI[1])]
                ])
            }
            break
        case 'FNSI':
            if (n[0] > n[1]) {
                alert('Verifica las condiciones para FNSI con x=' + DI[0] + ' y=' + DI[1])
            }
            const dummyFNSI = Math.ceil(Math.random() * (n[0] - 3)) + 2

            for (let k = 0; k < n[0]; ++k) {
                Asignationy.push(k)
                Asignationx.push(k)
            }

            Asignationy = unsortArray(Asignationy)
            Asignationx = unsortArray(Asignationx)
            Asignationx = Asignationx.slice(0, dummyFNSI)
            Asignationy = Asignationy.slice(0, dummyFNSI)
            for (let k = 0; k < dummyFNSI; ++k) {
                Relation.push([Asignationx[k], Asignationy[k]])
            }
            break
    }
    const arreglo = []
    for (let k = 0; k < Relation.length; ++k) {
        arreglo.push([DI[0][Relation[k][0]], DI[1][Relation[k][1]]])
    }
    //console.log(arreglo)
    return arreglo
    //return diagramaAsignacion([DI[0],DI[1],Relation],[480,300])
}
export function mcm(numeros) {// Mínimo común múltiplo
    function calcularMCD(a, b) {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b !== 0) {
            let temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    }
    function calcularMCMDosNumeros(a, b) {
        return Math.abs(a * b) / calcularMCD(a, b);
    }
    if (!Array.isArray(numeros)) {
        throw new Error("La entrada debe ser un arreglo");
    }

    if (numeros.length === 0) {
        throw new Error("El arreglo no puede estar vacío");
    }

    if (numeros.some(num => !Number.isInteger(num))) {
        throw new Error("Todos los elementos deben ser números enteros");
    }
    if (numeros.length === 1) {
        return Math.abs(numeros[0]);
    }
    let mcm = calcularMCMDosNumeros(numeros[0], numeros[1]);
    for (let i = 2; i < numeros.length; i++) {
        mcm = calcularMCMDosNumeros(mcm, numeros[i]);
    }
    return mcm;
}
export function mcd(numeros) {//maximo comun denominador
    // Filtrar ceros y tomar valor absoluto
    let nums = numeros.filter(num => num !== 0).map(num => Math.abs(num));
    if (nums.length === 0) {
        throw new Error("La lista no contiene números distintos de cero");
    }
    // Función auxiliar para MCD de dos números
    function mcdDos(a, b) {
        while (b !== 0) {
            let temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    }
    // Reducir la lista usando mcdDos
    return nums.reduce((acc, val) => mcdDos(acc, val));
}

//Abajo no debe tomarse en cuenta
const tlacu = (function () {

    return {
        mcd: function (numeros) {
            // Filtrar ceros y tomar valor absoluto
            let nums = numeros.filter(num => num !== 0).map(num => Math.abs(num));
            if (nums.length === 0) {
                throw new Error("La lista no contiene números distintos de cero");
            }
            // Función auxiliar para MCD de dos números
            function mcdDos(a, b) {
                while (b !== 0) {
                    let temp = b;
                    b = a % b;
                    a = temp;
                }
                return a;
            }
            // Reducir la lista usando mcdDos
            return nums.reduce((acc, val) => mcdDos(acc, val));
        },
        mcm: function (numeros) {
            function calcularMCD(a, b) {
                a = Math.abs(a);
                b = Math.abs(b);
                while (b !== 0) {
                    let temp = b;
                    b = a % b;
                    a = temp;
                }
                return a;
            }
            function calcularMCMDosNumeros(a, b) {
                return Math.abs(a * b) / calcularMCD(a, b);
            }
            if (!Array.isArray(numeros)) {
                throw new Error("La entrada debe ser un arreglo");
            }

            if (numeros.length === 0) {
                throw new Error("El arreglo no puede estar vacío");
            }

            if (numeros.some(num => !Number.isInteger(num))) {
                throw new Error("Todos los elementos deben ser números enteros");
            }
            if (numeros.length === 1) {
                return Math.abs(numeros[0]);
            }
            let mcm = calcularMCMDosNumeros(numeros[0], numeros[1]);
            for (let i = 2; i < numeros.length; i++) {
                mcm = calcularMCMDosNumeros(mcm, numeros[i]);
            }
            return mcm;
        },
        mediatriz: function (p1, p2) {
            //p1 y p2 son arreglos de dos elementos [x,y]
            const mx = (p1[0] + p2[0]) / 2;
            const my = (p1[1] + p2[1]) / 2;
            let dx = p2[0] - p1[0];
            let dy = p2[1] - p1[1];
            if (dx === 0 && dy === 0) {
                throw new Error("Los puntos no pueden ser iguales");
            }
            if (dx === 0) {
                // Recta vertical, bisectriz es horizontal
                // y = my
                return { general: `y = ${my}`, PO: `y = ${my}` };// Forma general y pendiente ordenada al origen
            }
            if (dy === 0) {
                // Recta horizontal, bisectriz es vertical
                // x = mx
                return { general: `x = ${mx}`, PO: `x = ${mx}` };// Forma general y pendiente ordenada al origen
            }
            let A = dx
            let B = dy;
            let C = -dx * mx - dy * my;
            console.log("Original:", A, B, C)

            let d = tlacu.mcd([A, B, C]) * (A < 0 ? -1 : 1); // Aseguramos que A sea positivo
            A /= d;
            B /= d;
            C /= d;
            console.log("Modificado:", A, B, C)

            return {
                general: `${A == 1 ? '' : A} x ${B < 0 ? '-' : '+'} ${Math.abs(B) == 1 ? '' : Math.abs(B)} y ${C < 0 ? '-' : '+'} ${Math.abs(C)} = 0`,
                PO: `y = ${tlacu.poli.print(tlacu.poli.simplificar([[-A, B], [-C, B]]))}`
            };
        },
        stat: {
            cuartil: function (datos) {

                let arr = [...datos]
                arr.sort((a, b) => a - b)
                const n = arr.length
                const q2 = (n + 1) / 2
                const q1 = Math.ceil(q2) / 2
                const q3 = 2 * q2 - q1
                const getQuartile = (index) => {
                    const pos = Math.floor(index);
                    if (index - pos == 0.5) {
                        return (arr[pos - 1] + arr[pos]) / 2;

                    } else {
                        return arr[Math.round(index - 1)];
                    }
                };
                console.log('Revisado ')
                return [getQuartile(1), getQuartile(q1), getQuartile(q2), getQuartile(q3), getQuartile(n)]


            }

        },
        graph: {
            lienzo: function (size, xlim, ylim, tick, label = ["", ""]) {

                let S = `<svg height="${size[0]}" width="${size[1]}" style="border: solid red 2px">
                </svg>`
                let L = []
                return [L, S]
            }
        },
        custom: {
            string2array: function (raw) {
                return raw.split(',');
            }
        },

        metNum: {
            newton: function (f, df, x0, maxIter = 5, op = true) {
                let x = x0
                let iter = 0
                let cadena = "<table class='tlacuache_tabla_dato'><tr style='border_bottom:solid 2px black'><td>It</td><td>$a$</td><td>$f(a)$</td><td>$m_l$ </td><td>$b_l$ </td><td>$x_n$ </td></tr>"
                while (iter < maxIter) {
                    cadena += `<tr><td>${iter + 1}</td><td>${x.toPrecision(3)}</td><td>${f(x).toPrecision(3)}</td><td>${df(x).toPrecision(3)}</td><td>${(-x * df(x) + f(x)).toPrecision(3)}</td><td>${(x - f(x) / df(x)).toPrecision(3)}</td></tr>`
                    x = x - f(x) / df(x)
                    iter++
                }
                cadena += '</table>'
                return op == true ? cadena : x
            },
            secante: function (f, x0, x1, maxIter = 5, op = true) {
                let iter = 0
                let cadena = "<table class='tlacuache_tabla_dato'><tr style='border_bottom:solid 2px black'><td>It</td><td>$a$</td><td>$b$</td><td>$c$ </td></tr>"
                while (iter < maxIter) {
                    cadena += `<tr><td>${iter + 1}</td><td>${x0.toPrecision(3)}</td><td>${x1.toPrecision(3)}</td><td>${(x1 - f(x1) * (x1 - x0) / (f(x1) - f(x0))).toPrecision(3)}</td></tr>`
                    let x2 = x1 - f(x1) * (x1 - x0) / (f(x1) - f(x0))
                    x0 = x1
                    x1 = x2
                    iter++
                }
                cadena += '</table>'
                return op ? cadena : x1
            },
            biseccion: function (f, a, b, maxIter = 5, op = true) {
                let iter = 0
                let cadena = "<table class='tlacuache_tabla_dato'><tr style='border_bottom:solid 2px black'><td>It</td><td>$a$</td><td>$b$</td><td>$c$ </td></tr>"
                let fa = f(a), fb = f(b), fc
                while (iter < maxIter) {
                    let c = (a + b) / 2
                    fc = f(c)
                    cadena += `<tr><td>${iter + 1}</td><td>${a.toPrecision(3)}(${fa < 0 ? '-' : '+'})</td><td>${b.toPrecision(3)}(${fb < 0 ? '-' : '+'})</td><td>${c.toPrecision(3)}(${fc < 0 ? '-' : '+'})</td></tr>`
                    if (f(c) == 0) {
                        cadena += '</table>'
                        return op ? cadena : c
                    } else if (f(a) * f(c) < 0) {
                        b = c
                    } else {
                        a = c
                    }
                    iter++
                }
                cadena += '</table>'
                return op ? cadena : (a + b) / 2
            },
            regulaFalsi: function (f, a, b, tol = 1e-8, maxIter = 100) {
                let error = tol + 1
                let iter = 0
                while (error > tol && iter < maxIter) {
                    let c = b - f(b) * (b - a) / (f(b) - f(a))
                    if (f(c) == 0) {
                        return c
                    } else if (f(a) * f(c) < 0) {
                        b = c
                    } else {
                        a = c
                    }
                    error = Math.abs(b - a)
                    iter++
                }
                return (a + b) / 2
            },
            puntoFijo: function (g, x0, tol = 1e-8, maxIter = 100) {
                let x = x0
                let error = tol + 1
                let iter = 0
                while (error > tol && iter < maxIter) {
                    let x1 = g(x)
                    error = Math.abs(x1 - x)
                    x = x1
                    iter++
                }
            }
        }
    };
})();