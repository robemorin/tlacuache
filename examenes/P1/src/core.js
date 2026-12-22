// src/core.js

let temario = [];
let previewTimer = null; // Temporizador para evitar parpadeos al mover el mouse rápido

// Inicialización
document.addEventListener('DOMContentLoaded', async () => {
    crearContenedorPreview(); // Crear el div oculto para la vista previa
    await cargarTemario();
    await cargarEjercicioDefault();
});

async function cargarEjercicioDefault() {
    const lienzo = document.getElementById('examen-lienzo');
    if (!lienzo) return;

    try {
        const rutaAbsoluta = new URL('./ejercicios/0.1.1.1.js', document.baseURI).href;
        const modulo = await import(rutaAbsoluta);
        const data = await modulo.generar(1);
        const puntos = modulo.metadata && modulo.metadata.puntos ? modulo.metadata.puntos : 6;
        const titulo = modulo.metadata && modulo.metadata.titulo ? modulo.metadata.titulo : "Ejercicio en Revisión";

        const labelPuntos = `[Puntos del ejercicio: ${puntos}]`;

        const htmlPreguntas = `
            <div class="no-print" style="background:#e3f2fd; border:1px solid #90caf9; padding:8px 12px; margin-bottom:15px; border-radius:4px; font-size:0.9rem; color:#0d47a1;">
                <strong>Vista Rápida por Defecto:</strong> <code>0.1.1.1.js</code> (${titulo})
            </div>
            <article class="pregunta-wrapper">
                <aside class="info-pregunta">
                    ${labelPuntos}
                </aside>
                
                <div class="contenido-pregunta">
                    ${data.html}
                </div>
            </article>
        `;

        const textoRespuesta = data.respuesta ? data.respuesta : "<i>Sin respuesta definida</i>";
        const bloqueSolucionario = `
            <section class="seccion-respuestas">
                <h2>Hoja de Claves y Respuestas</h2>
                <div class="lista-respuestas">
                    <div class="item-respuesta">
                        <strong>1.</strong> ${textoRespuesta}
                    </div>
                </div>
            </section>
        `;

        lienzo.innerHTML = htmlPreguntas + bloqueSolucionario;

        if (data.postRender && typeof data.postRender === 'function') {
            try { data.postRender(); } catch (e) { console.error(e); }
        }

        if (window.MathJax) {
            MathJax.Hub.Queue(["Typeset", MathJax.Hub, lienzo]);
        }
    } catch (err) {
        console.log("No hay 0.1.1.1.js provisional o ocurrió un error:", err);
    }
}

// --- 1. LÓGICA DE VISTA PREVIA ---

function crearContenedorPreview() {
    const div = document.createElement('div');
    div.id = 'preview-overlay';
    div.innerHTML = '<h4>Vista Previa</h4><div id="preview-content"></div>';
    document.body.appendChild(div);
}

async function mostrarPreview(ruta, titulo) {
    const overlay = document.getElementById('preview-overlay');
    const content = document.getElementById('preview-content');

    // Mostrar el cuadro cargando
    overlay.style.display = 'block';
    content.innerHTML = '<div class="loader-preview">Cargando...</div>';

    try {
        // Ruta absoluta (Crítico para que funcione)
        const rutaAbsoluta = new URL(ruta, document.baseURI).href;

        // Importar solo este módulo
        const modulo = await import(rutaAbsoluta);

        // Generar versión de muestra (Usamos "Vista" como índice)
        const data = await modulo.generar("Vista");

        content.innerHTML = `
            <div class="preview-header"><strong>${titulo}</strong></div>
            <div class="preview-body">
                ${data.html}
            </div>
            <div class="preview-footer">
                Respuesta: <span style="color:blue">${data.respuesta || "?"}</span>
            </div>
        `;

        // Renderizar MathJax en el preview
        if (window.MathJax) {
            MathJax.Hub.Queue(["Typeset", MathJax.Hub, content]);
        }

    } catch (err) {
        console.error(err);
        content.innerHTML = '<span style="color:red">Error cargando vista previa</span>';
    }
}

function ocultarPreview() {
    const overlay = document.getElementById('preview-overlay');
    if (overlay) {
        overlay.style.display = 'none';
        const content = document.getElementById('preview-content');
        if (content) content.innerHTML = '';
    }
}

// --- 2. CARGA DE TEMARIO ---

async function cargarTemario() {
    const contenedorMenu = document.getElementById('menu-container');
    try {
        const response = await fetch('./temario.json');
        if (!response.ok) throw new Error("No se encontró temario.json");
        temario = await response.json();
        renderizarMenu(temario, contenedorMenu);
    } catch (error) {
        console.error(error);
        contenedorMenu.innerHTML = `<p style="color:red; padding:10px">Error cargando temario.json.</p>`;
    }
}

function renderizarMenu(datos, contenedor) {
    contenedor.innerHTML = '';

    const activarAcordeon = (detalle, selectorHermanos) => {
        detalle.addEventListener('toggle', () => {
            if (!detalle.open) return;
            const padre = detalle.parentElement;
            if (!padre) return;
            padre.querySelectorAll(`:scope > ${selectorHermanos}[open]`).forEach(otro => {
                if (otro !== detalle) otro.open = false;
            });
        });
    };

    datos.forEach(tema => {
        const totalTema = tema.subtemas.reduce((acc, s) =>
            acc + s.secciones.reduce((a2, sec) => a2 + sec.ejercicios.length, 0), 0);

        // NIVEL 1: TEMA (Details Principal)
        const detalleTema = document.createElement('details');
        detalleTema.open = false;
        detalleTema.className = 'nivel-tema';
        activarAcordeon(detalleTema, 'details.nivel-tema');

        const resumenTema = document.createElement('summary');
        resumenTema.innerHTML = `<span class="summary-titulo">${tema.nombre}</span><span class="badge-count">${totalTema}</span>`;
        detalleTema.appendChild(resumenTema);

        const listaSubtemas = document.createElement('div');
        listaSubtemas.className = 'contenedor-subtemas';

        tema.subtemas.forEach(sub => {
            const totalSub = sub.secciones.reduce((acc, sec) => acc + sec.ejercicios.length, 0);

            // NIVEL 2: SUBTEMA (Details Anidado)
            const detalleSub = document.createElement('details');
            detalleSub.open = false;
            detalleSub.className = 'nivel-subtema';
            activarAcordeon(detalleSub, 'details.nivel-subtema');

            const resumenSub = document.createElement('summary');
            resumenSub.innerHTML = `<span class="summary-titulo">${sub.nombre}</span><span class="badge-count">${totalSub}</span>`;
            detalleSub.appendChild(resumenSub);

            const listaSecciones = document.createElement('div');
            listaSecciones.className = 'contenedor-secciones';

            sub.secciones.forEach(sec => {
                // NIVEL 3: SECCIÓN (Details Anidado - colapsable)
                const detalleSec = document.createElement('details');
                detalleSec.open = false;
                detalleSec.className = 'nivel-seccion';
                activarAcordeon(detalleSec, 'details.nivel-seccion');

                const resumenSec = document.createElement('summary');
                resumenSec.innerHTML = `<span class="summary-titulo">${sec.nombre}</span><span class="badge-count">${sec.ejercicios.length}</span>`;
                detalleSec.appendChild(resumenSec);

                const listaEjercicios = document.createElement('div');
                listaEjercicios.className = 'contenedor-ejercicios';

                sec.ejercicios.forEach(ej => {
                    // NIVEL 4: EJERCICIO (Input)
                    const label = document.createElement('label');
                    label.className = 'control-ejercicio';

                    // Eventos hover (Vista Previa)
                    label.addEventListener('mouseenter', () => {
                        clearTimeout(previewTimer);
                        previewTimer = setTimeout(() => mostrarPreview(ej.ruta, ej.titulo), 300);
                    });
                    label.addEventListener('mouseleave', () => {
                        clearTimeout(previewTimer);
                        ocultarPreview();
                    });

                    label.innerHTML = `
                        <input type="checkbox" class="selector-ejercicio" 
                               data-ruta="${ej.ruta}" 
                               data-puntos="${ej.puntos}">
                        <span>${ej.titulo}</span>
                    `;
                    listaEjercicios.appendChild(label);
                });

                detalleSec.appendChild(listaEjercicios);
                listaSecciones.appendChild(detalleSec);
            });

            detalleSub.appendChild(listaSecciones);
            listaSubtemas.appendChild(detalleSub);
        });

        detalleTema.appendChild(listaSubtemas);
        contenedor.appendChild(detalleTema);
    });
}

// --- 3. GENERACIÓN DE EXAMEN (Versión Robusta) ---

window.generarExamen = async function () {
    const seleccionados = document.querySelectorAll('.selector-ejercicio:checked');
    const lienzo = document.getElementById('examen-lienzo');

    lienzo.innerHTML = '<div class="loader">Generando examen...</div>';

    let htmlPreguntas = '';
    let htmlRespuestas = '';
    let colaDeScripts = [];
    let totalPuntos = 0;
    let contadorPregunta = 1;

    const fecha = new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long' });
    htmlPreguntas += `<div class="no-screen">
        <header class="encabezado-examen">
            <div class="datos-escuela">
                <h1>Colegio María Montessori de Monclova</h1>
                <h2>Matemáticas NM: Aplicaciones e interpretaciones</h2>
            </div>
            <div class="datos-alumno">
                <p><strong>Docente:</strong> M.C. Roberto A. Morin R.</p>
                <p><strong>Nombre:</strong> ___________________________________________________</p>
                <p><strong>Fecha:</strong> ${fecha} &nbsp;&nbsp; | &nbsp;&nbsp; <strong>Calificación:</strong> _______</p>
            </div>
        </header>
        <hr class="separador-header">
        <h3><b>Instrucciones</b></h3> 
    <hr style='border-top: 3px solid black;'>
    <div style="font-size:0.8em;text-align: justify;">
<ul><li>No abra esta prueba hasta que se le autorice</li>
        <li>En esta prueba es necesario usar una calculadora gráfica</li>
        <li>Conteste todas las preguntas en el cuadernillo</li>
        <li>Salvo se indique lo contrario en la pregunta, todas las respuestas numéricas deberán ser exactas o aproximadas a tres cifras significativas</li><li>Use tinta negra o azul, excepto en diagramas que debe usarse lápiz </li><li>Se necesita una copia sin anotaciones del cuadernillo de fórmulas de Matemáticas Aplicaciones e Interpretaciones NM para la prueba</li>
        <li> No está permitido apuntes, ni hablar durante el examen</li>
        </ul>
    </div>
    <div style="font-size:0.7em;text-align: justify;">
    <i>Se otorgará la máxima puntuación a las respuestas correctas. Cuando la respuesta sea incorrecta se otorgarán algunos puntos siempre que aparezca el método empleado y éste sea correcto. Donde sea necesario, puede utilizar para sus cálculos el espacio que queda debajo del cuadro. Para los resultados obtenidos con calculadora de pantalla gráfica, deberá reflejarse por escrito el proceso seguido hasta su obtención. Por ejemplo, cuando deba utilizar gráficas de una calculadora de pantalla gráfica para hallar soluciones, deberá dibujar esas gráficas en su respuesta.</i>
    </div>
    </div>
    `;

    for (const input of seleccionados) {
        const ruta = input.dataset.ruta;
        try {
            const rutaAbsoluta = new URL(ruta, document.baseURI).href;
            const modulo = await import(rutaAbsoluta);
            const data = await modulo.generar(contadorPregunta);
            // ... dentro del bucle for ...

            // Formato del puntaje (Ej: [6 puntos])
            const labelPuntos = `[Puntos del ejercicio ${input.dataset.puntos}]`;
            const nombreArchivo = ruta.split('/').pop();
            const tituloEj = (modulo.metadata && modulo.metadata.titulo) ? modulo.metadata.titulo : '';
            const trazaEj = (modulo.metadata && modulo.metadata.traza) ? ` &nbsp;|&nbsp; <code>${modulo.metadata.traza}</code>` : '';

            htmlPreguntas += `
                <article class="pregunta-wrapper">
                    <div class="no-print" style="background:#f1f5f9; border:1px solid #cbd5e1; border-radius:4px; padding:4px 10px; margin-bottom:8px; font-family:Arial,sans-serif; font-size:0.78rem; color:#334155; display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap;">
                        <span><strong>${tituloEj}</strong></span>
                        <span><code>${nombreArchivo}</code>${trazaEj}</span>
                    </div>
                    <aside class="info-pregunta">
                        ${labelPuntos}
                    </aside>
                    
                    <div class="contenido-pregunta">
                        ${data.html}
                    </div>
                </article>
            `;

            const textoRespuesta = data.respuesta ? data.respuesta : "<i>Sin respuesta definida</i>";
            htmlRespuestas += `
                <div class="item-respuesta">
                    <strong>${contadorPregunta}.</strong> ${textoRespuesta}
                </div>
            `;

            if (data.postRender && typeof data.postRender === 'function') {
                colaDeScripts.push(data.postRender);
            }

            totalPuntos += parseInt(input.dataset.puntos || 0);
            contadorPregunta++;

        } catch (err) {
            console.error(`Error cargando ${ruta}:`, err);
            htmlPreguntas += `<div class="error-box">Error al cargar ejercicio ${contadorPregunta}</div>`;
        }
    }

    htmlPreguntas += `
        <div class="resumen-final no-print">
            <p>Total de preguntas: ${contadorPregunta - 1}</p>
            <p>Total de puntos: ${totalPuntos}</p>
        </div>
    `;

    const bloqueSolucionario = `
        <section class="seccion-respuestas">
            <h2>Hoja de Claves y Respuestas</h2>
            <div class="lista-respuestas">
                ${htmlRespuestas}
            </div>
        </section>
    `;

    lienzo.innerHTML = htmlPreguntas + bloqueSolucionario;

    colaDeScripts.forEach(fn => { try { fn(); } catch (e) { console.error(e); } });

    if (window.MathJax) {
        MathJax.Hub.Queue(["Typeset", MathJax.Hub, lienzo]);
    }
};