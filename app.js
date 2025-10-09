// app.js

document.addEventListener('DOMContentLoaded', () => {
    const mallaCurricular = {
        "semestres": [
            {
                "titulo": "I Semestre",
                "materias": [
                    { "nombre": "LENGUAJE Y COMUNICACIÓN", "codigo": "4701121", "creditos": 2, "prerrequisitos": [], "color": "#ffb3ba" },
                    { "nombre": "METODOLO. DE LA INVESTIG. I", "codigo": "4703121", "creditos": 2, "prerrequisitos": [], "color": "#ffdfba" },
                    { "nombre": "MATEMÁTICA I", "codigo": "4701141", "creditos": 4, "prerrequisitos": [], "color": "#ffffba" },
                    { "nombre": "ACTIVIDAD DE ORIENTACION", "codigo": "4702121", "creditos": 2, "prerrequisitos": [], "color": "#baffc9" },
                    { "nombre": "EDUCACION FISICA Y DEPORTES I", "codigo": "4702111", "creditos": 1, "prerrequisitos": [], "color": "#bae1ff" },
                    { "nombre": "ACT. DE FORMACION CULTURAL I", "codigo": "4701111", "creditos": 1, "prerrequisitos": [], "color": "#c9baff" },
                    { "nombre": "INTRO. A LA ING. DE SISTEMAS", "codigo": "4704121", "creditos": 2, "prerrequisitos": [], "color": "#ffb3ba" },
                    { "nombre": "ALGEBRA I", "codigo": "4701131", "creditos": 3, "prerrequisitos": [], "color": "#ffdfba" },
                    { "nombre": "INTRODUCCION A LA COMPUTACION", "codigo": "4705121", "creditos": 2, "prerrequisitos": [], "color": "#ffffba" }
                ]
            },
            {
                "titulo": "II Semestre",
                "materias": [
                    { "nombre": "INTROD. A LA ADMINISTRACION", "codigo": "4703222", "creditos": 2, "prerrequisitos": [], "color": "#baffc9" },
                    { "nombre": "ECONOMIA GENERAL", "codigo": "4702222", "creditos": 2, "prerrequisitos": [], "color": "#bae1ff" },
                    { "nombre": "MATEMÁTICA II", "codigo": "4701242", "creditos": 4, "prerrequisitos": ["4701141"], "color": "#c9baff" },
                    { "nombre": "EDUC., SALUD FISICA Y DEPORTES II", "codigo": "4702112", "creditos": 1, "prerrequisitos": [], "color": "#ffb3ba" },
                    { "nombre": "ACT. DE FORMACION CULTURAL II", "codigo": "4701112", "creditos": 1, "prerrequisitos": [], "color": "#ffdfba" },
                    { "nombre": "INGLES I", "codigo": "4701122", "creditos": 2, "prerrequisitos": [], "color": "#ffffba" },
                    { "nombre": "ALGEBRA LINEAL", "codigo": "4701232", "creditos": 3, "prerrequisitos": ["4701131", "4701141"], "color": "#baffc9" },
                    { "nombre": "LENGUAJE DE PROGRAMACION I", "codigo": "4701222", "creditos": 2, "prerrequisitos": ["4704121", "4705121"], "color": "#bae1ff" },
                    { "nombre": "FISICA I", "codigo": "4702232", "creditos": 3, "prerrequisitos": ["4701141"], "color": "#c9baff" }
                ]
            },
            {
                "titulo": "III Semestre",
                "materias": [
                    { "nombre": "MATEMÁTICA III", "codigo": "4701243", "creditos": 4, "prerrequisitos": ["4701242"], "color": "#ffb3ba" },
                    { "nombre": "CONTABILIDAD I", "codigo": "4701233", "creditos": 3, "prerrequisitos": [], "color": "#ffdfba" },
                    { "nombre": "LENGUAJE DE PROGRAMACION II", "codigo": "4701323", "creditos": 2, "prerrequisitos": ["4701222"], "color": "#ffffba" },
                    { "nombre": "INGLES II", "codigo": "4701223", "creditos": 2, "prerrequisitos": ["4701122"], "color": "#baffc9" },
                    { "nombre": "TEORIA DE SISTEMAS", "codigo": "4701333", "creditos": 3, "prerrequisitos": ["4704121"], "color": "#bae1ff" },
                    { "nombre": "FISICA II", "codigo": "4702243", "creditos": 4, "prerrequisitos": ["4702232", "4701242"], "color": "#c9baff" }
                ]
            },
            {
                "titulo": "IV Semestre",
                "materias": [
                    { "nombre": "LENGUAJE DE PROGRAMACION III", "codigo": "4701324", "creditos": 2, "prerrequisitos": ["4701323"], "color": "#ffb3ba" },
                    { "nombre": "MATEMÁTICA IV", "codigo": "4701244", "creditos": 4, "prerrequisitos": ["4701243"], "color": "#ffdfba" },
                    { "nombre": "CONTABILIDAD II", "codigo": "4701234", "creditos": 3, "prerrequisitos": ["4701233"], "color": "#ffffba" },
                    { "nombre": "ESTADISTICA I", "codigo": "4702334", "creditos": 3, "prerrequisitos": ["4701242"], "color": "#baffc9" },
                    { "nombre": "ESTRUCTURAS DISCRETAS Y GRAFOS", "codigo": "4703334", "creditos": 3, "prerrequisitos": ["4701242", "4701323"], "color": "#bae1ff" },
                    { "nombre": "LABORATORIO DE FISICA", "codigo": "4701224", "creditos": 2, "prerrequisitos": ["4702243"], "color": "#c9baff" },
                    { "nombre": "ELECTIVA I", "codigo": "4701334", "creditos": 3, "prerrequisitos": [], "color": "#ffb3ba" }
                ]
            },
            {
                "titulo": "V Semestre",
                "materias": [
                    { "nombre": "PROGRAMACION NUMERICA", "codigo": "4706335", "creditos": 3, "prerrequisitos": ["4701324", "4701244"], "color": "#ffdfba" },
                    { "nombre": "ESTADISTICA II", "codigo": "4702335", "creditos": 3, "prerrequisitos": ["4702334"], "color": "#ffffba" },
                    { "nombre": "TEORIA DE LA ORGANIZACION", "codigo": "4701325", "creditos": 2, "prerrequisitos": ["4703222", "4701333"], "color": "#baffc9" },
                    { "nombre": "ANALISIS Y DISEÑO DE SISTEMAS", "codigo": "4703335", "creditos": 3, "prerrequisitos": ["4701333"], "color": "#bae1ff" },
                    { "nombre": "BASE DE DATOS", "codigo": "4704335", "creditos": 3, "prerrequisitos": ["4701324", "4703334"], "color": "#c9baff" },
                    { "nombre": "ELECTIVA II", "codigo": "4701335", "creditos": 3, "prerrequisitos": [], "color": "#ffb3ba" },
                    { "nombre": "ESTRUCTURA DE DATOS", "codigo": "4705335", "creditos": 3, "prerrequisitos": ["4701324"], "color": "#ffdfba" }
                ]
            },
            {
                "titulo": "VI Semestre",
                "materias": [
                    { "nombre": "PROGRAMACION NO NUMERICA I", "codigo": "4703336", "creditos": 3, "prerrequisitos": ["4706335"], "color": "#ffffba" },
                    { "nombre": "TEORIA DE LA INFORMACION", "codigo": "4701326", "creditos": 2, "prerrequisitos": ["4703335", "4704335"], "color": "#baffc9" },
                    { "nombre": "INGENIERIA ECONOMICA", "codigo": "4702326", "creditos": 2, "prerrequisitos": ["4701244", "4702222"], "color": "#bae1ff" },
                    { "nombre": "METODOLOGIA DE LA INVESTIGACION II", "codigo": "4701236", "creditos": 3, "prerrequisitos": ["4703121"], "color": "#c9baff" },
                    { "nombre": "SISTEMAS ELECTRICOS", "codigo": "4702236", "creditos": 3, "prerrequisitos": ["4701224"], "color": "#ffb3ba" },
                    { "nombre": "SISTEMAS OPERATIVOS I", "codigo": "4702336", "creditos": 3, "prerrequisitos": ["4703335"], "color": "#ffdfba" },
                    { "nombre": "ORGANIZACIÓN DEL COMPUTADOR", "codigo": "4701226", "creditos": 2, "prerrequisitos": ["4701324"], "color": "#ffffba" },
                    { "nombre": "ELECTIVA III", "codigo": "4701336", "creditos": 3, "prerrequisitos": [], "color": "#baffc9" },
                    { "nombre": "TALLER DE INDUCCIÓN AL SERVICIO COMUNITARIO", "codigo": "4700006", "creditos": 0, "prerrequisitos": [], "color": "#c9baff" }
                ]
            },
            {
                "titulo": "VII Semestre",
                "materias": [
                    { "nombre": "ELECTRONICA DIGITAL", "codigo": "4703347", "creditos": 4, "prerrequisitos": ["4701226", "4702236"], "color": "#ffb3ba" },
                    { "nombre": "PROGRAMACION NO NUMERICA II", "codigo": "4703337", "creditos": 3, "prerrequisitos": ["4703336"], "color": "#ffdfba" },
                    { "nombre": "PLANIFICACION DE SISTEMAS", "codigo": "4702337", "creditos": 3, "prerrequisitos": ["4703335", "4704335"], "color": "#ffffba" },
                    { "nombre": "SISTEMAS I", "codigo": "4701327", "creditos": 2, "prerrequisitos": ["4703335", "4703336"], "color": "#baffc9" },
                    { "nombre": "INVESTIGACION DE OPERACIONES I", "codigo": "4704337", "creditos": 3, "prerrequisitos": ["4701244", "4702335"], "color": "#bae1ff" },
                    { "nombre": "ELECTIVA IV", "codigo": "4701337", "creditos": 3, "prerrequisitos": [], "color": "#c9baff" },
                    { "nombre": "SISTEMAS OPERATIVOS II", "codigo": "4705337", "creditos": 3, "prerrequisitos": ["4702336"], "color": "#ffb3ba" },
                    { "nombre": "PROYECTO DE SERVICIO COMUNITARIO", "codigo": "4700007", "creditos": 0, "prerrequisitos": [], "color": "#ffdfba" }
                ]
            },
            {
                "titulo": "VIII Semestre",
                "materias": [
                    { "nombre": "SISTEMAS II", "codigo": "4702338", "creditos": 3, "prerrequisitos": ["4701327"], "color": "#ffffba" },
                    { "nombre": "SISTEMA DE INFORMACION", "codigo": "4703338", "creditos": 3, "prerrequisitos": ["4701326"], "color": "#baffc9" },
                    { "nombre": "INVESTIGACION DE OPERACIONES II", "codigo": "4704338", "creditos": 3, "prerrequisitos": ["4704337"], "color": "#bae1ff" },
                    { "nombre": "SIST. Y PROC. ADMINISTRATIVOS", "codigo": "4702328", "creditos": 2, "prerrequisitos": ["4701325"], "color": "#c9baff" },
                    { "nombre": "ELECTIVA V", "codigo": "4701338", "creditos": 3, "prerrequisitos": [], "color": "#ffb3ba" },
                    { "nombre": "SIMULACION DIGITAL", "codigo": "4701328", "creditos": 2, "prerrequisitos": ["4703347"], "color": "#ffdfba" },
                    { "nombre": "PROYECTO DE SERVICIO COMUNITARIO", "codigo": "4700008", "creditos": 0, "prerrequisitos": [], "color": "#ffffba" }
                ]
            },
            {
                "titulo": "IX Semestre",
                "materias": [
                    { "nombre": "OPTIMIZACION DE SIST. Y FUNCIONES", "codigo": "4703339", "creditos": 3, "prerrequisitos": ["4704338"], "color": "#baffc9" },
                    { "nombre": "AUDITORIA Y EVALUACION DE SIST.", "codigo": "4704339", "creditos": 3, "prerrequisitos": ["4702338"], "color": "#bae1ff" },
                    { "nombre": "ADMINISTRACION DE SIST. DE INFOR.", "codigo": "4702329", "creditos": 2, "prerrequisitos": ["4703338"], "color": "#c9baff" },
                    { "nombre": "DISEÑO EVALUACION DE PROYECTOS", "codigo": "4702339", "creditos": 3, "prerrequisitos": ["4704338"], "color": "#ffb3ba" },
                    { "nombre": "PROYECTO DE INVESTIGACION", "codigo": "4701449", "creditos": 4, "prerrequisitos": ["VIII SEM APROB"], "color": "#ffdfba" },
                    { "nombre": "ELECTIVA VI", "codigo": "4701339", "creditos": 3, "prerrequisitos": [], "color": "#ffffba" },
                    { "nombre": "ETICA Y DEONTOLOGIA PROFESIONAL", "codigo": "4701329", "creditos": 2, "prerrequisitos": ["155 UCA"], "color": "#baffc9" }
                ]
            },
            {
                "titulo": "X Semestre",
                "materias": [
                    { "nombre": "PASANTIA", "codigo": "4714810", "creditos": 8, "prerrequisitos": ["IX APROBADO"], "color": "#bae1ff" },
                    { "nombre": "TRABAJO DE GRADO", "codigo": "4714610", "creditos": 6, "prerrequisitos": ["4701449"], "color": "#c9baff" }
                ]
            }
        ]
    };

    // --- Referencias del DOM ---
    const mallaContainer = document.getElementById('malla-container');
    const themeToggleButton = document.getElementById('theme-toggle');
    const haloColorSelect = document.getElementById('halo-color-select');
    const body = document.body;

    // --- Estado persistente ---
    let aprobadas = JSON.parse(localStorage.getItem('materiasAprobadas')) || [];
    let haloColor = localStorage.getItem('haloColor') || 'gold';
    let enCurso = JSON.parse(localStorage.getItem('materiasEnCurso')) || [];
    let notasCurso = JSON.parse(localStorage.getItem('notasCurso')) || {};
    // estructura: { "codigoMateria": [nota1, nota2, ...] }

    // --- Utilidades ---
    const guardarEstado = () => {
        localStorage.setItem('materiasAprobadas', JSON.stringify(aprobadas));
        localStorage.setItem('haloColor', haloColor);
        localStorage.setItem('materiasEnCurso', JSON.stringify(enCurso));
        localStorage.setItem('notasCurso', JSON.stringify(notasCurso));
    };

    const getMateriaByCodigo = (codigo) =>
        mallaCurricular.semestres.flatMap(s => s.materias).find(m => m.codigo === codigo);

    const isMateriaAprobada = (codigo) => aprobadas.includes(codigo);

    const canUnlockMateria = (materia) => {
        if (!materia.prerrequisitos.length) return true;

        return materia.prerrequisitos.every(prer => {
            if (prer.endsWith("APROBADO")) {
                const semestreIndex = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"]
                    .indexOf(prer.split(" ")[0]);
                return semestreIndex >= 0 &&
                    mallaCurricular.semestres[semestreIndex].materias.every(m => isMateriaAprobada(m.codigo));
            }
            if (prer === "155 UCA") {
                const creditos = aprobadas.reduce((sum, c) => {
                    const m = getMateriaByCodigo(c);
                    return sum + (m ? m.creditos : 0);
                }, 0);
                return creditos >= 155;
            }
            return isMateriaAprobada(prer);
        });
    };

    // --- Renderizado de la malla ---
    const actualizarMalla = () => {
        document.querySelectorAll('.materia').forEach(li => {
            const materia = getMateriaByCodigo(li.dataset.codigo);
            if (!materia) return;

            li.classList.remove('aprobado', 'desbloqueada', 'bloqueada');

            if (isMateriaAprobada(materia.codigo)) li.classList.add('aprobado');
            else if (canUnlockMateria(materia)) li.classList.add('desbloqueada');
            else li.classList.add('bloqueada');
        });
        document.documentElement.style.setProperty('--halo-color', haloColor);
    };

    const crearMateriaElemento = (materia) => {
        const li = document.createElement('li');
        li.classList.add('materia');
        li.dataset.codigo = materia.codigo;
        li.style.setProperty('--materia-color', materia.color);

        li.innerHTML = `
            <h4>${materia.nombre}</h4>
            <p>Código: ${materia.codigo}</p>
            <p>Créditos: ${materia.creditos}</p>
            <p>Prerrequisitos: ${materia.prerrequisitos.join(', ') || 'Ninguno'}</p>
            <button class="curso-btn">${enCurso.includes(materia.codigo) ? 'En curso' : 'Agregar a curso'}</button>
        `;
        li.title = `${materia.nombre} (${materia.creditos} créditos)`;

        // Click en la materia → aprobar/desaprobar
        li.addEventListener('click', (e) => {
            if (e.target.classList.contains('curso-btn')) return;
            if (li.classList.contains('bloqueada')) return;
            const { codigo } = materia;
            aprobadas = isMateriaAprobada(codigo)
                ? aprobadas.filter(c => c !== codigo)
                : [...aprobadas, codigo];
            guardarEstado();
            actualizarMalla();
        });

        // Botón agregar a curso
        li.querySelector('.curso-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMateriaEnCurso(materia.codigo);
            e.target.textContent = enCurso.includes(materia.codigo) ? 'En curso' : 'Agregar a curso';
        });

        return li;
    };

    const renderizarMalla = () => {
        mallaContainer.innerHTML = '';
        mallaCurricular.semestres.forEach(semestre => {
            const div = document.createElement('div');
            div.classList.add('semestre');

            const titulo = document.createElement('h3');
            titulo.textContent = semestre.titulo;

            const ul = document.createElement('ul');
            semestre.materias.forEach(m => ul.appendChild(crearMateriaElemento(m)));

            div.append(titulo, ul);
            mallaContainer.appendChild(div);
        });
        actualizarMalla();
    };

    // --- Materias en curso ---
    function toggleMateriaEnCurso(codigo) {
        if (enCurso.includes(codigo)) {
            enCurso = enCurso.filter(c => c !== codigo);
            delete notasCurso[codigo];
        } else {
            enCurso.push(codigo);
            notasCurso[codigo] = notasCurso[codigo] || [];
        }
        guardarEstado();
        renderizarMateriasEnCurso();
    }

    function renderizarMateriasEnCurso() {
        const cursoContainer = document.getElementById('curso-container');
        if (!cursoContainer) return;
        cursoContainer.innerHTML = '';

        enCurso.forEach(codigo => {
            const materia = getMateriaByCodigo(codigo);
            if (!materia) return;

            const card = document.createElement('div');
            card.classList.add('materia-curso');

            card.innerHTML = `
            <h3>${materia.nombre}</h3>
            <div class="cortes">
                <div>
                    <h4>Corte 1</h4>
                    <label>Nota (10%): 
                        <input type="number" step="0.1" min="0" max="20" data-peso="0.1">
                        <span class="detalle"></span>
                    </label>
                    <label>Nota (20%): 
                        <input type="number" step="0.1" min="0" max="20" data-peso="0.2">
                        <span class="detalle"></span>
                    </label>
                </div>
                <div>
                    <h4>Corte 2</h4>
                    <label>Nota (10%): 
                        <input type="number" step="0.1" min="0" max="20" data-peso="0.1">
                        <span class="detalle"></span>
                    </label>
                    <label>Nota (20%): 
                        <input type="number" step="0.1" min="0" max="20" data-peso="0.2">
                        <span class="detalle"></span>
                    </label>
                </div>
                <div>
                    <h4>Corte 3</h4>
                    <label>Nota (20%): 
                        <input type="number" step="0.1" min="0" max="20" data-peso="0.2">
                        <span class="detalle"></span>
                    </label>
                    <label>Nota (20%): 
                        <input type="number" step="0.1" min="0" max="20" data-peso="0.2">
                        <span class="detalle"></span>
                    </label>
                </div>
            </div>
            <p class="resultado">Avance: 0% | Acumulado: 0 / 20</p>
            <button class="quitar-btn">Quitar de curso</button>
        `;

            // Inputs con valores guardados
            const inputs = card.querySelectorAll('input');
            inputs.forEach((input, i) => {
                if (notasCurso[codigo] && notasCurso[codigo][i] !== undefined) {
                    input.value = notasCurso[codigo][i];
                }
                input.addEventListener('input', () => {
                    if (!notasCurso[codigo]) notasCurso[codigo] = [];
                    notasCurso[codigo][i] = input.value ? parseFloat(input.value) : null;
                    guardarEstado();
                    calcularNotaMateria(card, codigo);
                });
            });

            // Botón quitar
            card.querySelector('.quitar-btn').addEventListener('click', () => {
                toggleMateriaEnCurso(codigo);
            });

            cursoContainer.appendChild(card);
            calcularNotaMateria(card, codigo);
        });
    }

    function calcularNotaMateria(card, codigo) {
        const inputs = card.querySelectorAll('input');
        const detalles = card.querySelectorAll('.detalle');

        let acumulado = 0;
        let total = 0;

        inputs.forEach((input, i) => {
            const peso = parseFloat(input.dataset.peso);
            total += peso * 20;

            if (input.value) {
                const nota = parseFloat(input.value);
                const aporte = (nota * peso).toFixed(2);
                acumulado += nota * peso;
                detalles[i].textContent = ` ➝ ${nota} x ${peso} = ${aporte}`;
            } else {
                detalles[i].textContent = '';
            }
        });

        const porcentaje = total > 0 ? ((acumulado / total) * 100).toFixed(1) : 0;
        card.querySelector('.resultado').textContent =
            `Avance: ${porcentaje}% | Acumulado: ${acumulado.toFixed(2)} / 20`;
    }


    // --- Tema claro/oscuro ---
    const setTheme = (theme) => {
        body.classList.remove('light-theme', 'dark-theme');
        body.classList.add(theme);
        localStorage.setItem('theme', theme);
    };

    themeToggleButton.addEventListener('click', () => {
        const nextTheme = localStorage.getItem('theme') === 'dark-theme'
            ? 'light-theme'
            : 'dark-theme';
        setTheme(nextTheme);
    });

    // --- Color del halo ---
    haloColorSelect.value = haloColor;
    haloColorSelect.addEventListener('change', (e) => {
        haloColor = e.target.value;
        guardarEstado();
        actualizarMalla();
    });

    // --- Inicialización ---
    setTheme(localStorage.getItem('theme') || 'light-theme');
    renderizarMalla();
    renderizarMateriasEnCurso();

    // --- HORARIO ---
    let horarioGuardado = JSON.parse(localStorage.getItem('horario')) || {};

    // Genera la tabla de horario (bloques de 45 min)
    function generarHorario() {
        const horarioTable = document.querySelector('#horario-table tbody');
        horarioTable.innerHTML = '';

        const horas = [];
        let hora = 7, minuto = 0;
        for (let i = 0; i < 16; i++) { // de 7:00 a 19:00
            const horaStr = `${hora.toString().padStart(2, '0')}:${minuto === 0 ? '00' : '45'}`;
            horas.push(horaStr);
            minuto += 45;
            if (minuto >= 60) {
                hora++;
                minuto = 0;
            }
        }

        horas.forEach(h => {
            const tr = document.createElement('tr');
            const th = document.createElement('th');
            th.textContent = h;
            tr.appendChild(th);

            for (let d = 0; d < 6; d++) { // lunes a sábado
                const td = document.createElement('td');
                td.dataset.dia = d;
                td.dataset.hora = h;
                td.classList.add('bloque');
                td.addEventListener('click', () => abrirMenuBloque(td));
                tr.appendChild(td);
            }

            horarioTable.appendChild(tr);
        });
    }

    // Muestra menú al hacer clic en un bloque
    function abrirMenuBloque(td) {
        const dia = td.dataset.dia;
        const hora = td.dataset.hora;

        const materiaActual = horarioGuardado[dia]?.[hora]
            ? getMateriaByCodigo(horarioGuardado[dia][hora])
            : null;

        let opcionesTexto = "Selecciona una opción:\n";
        opcionesTexto += materiaActual
            ? `1. Cambiar materia (${materiaActual.nombre})\n2. Eliminar materia\n3. Cancelar`
            : "1. Asignar materia\n2. Cancelar";

        const opcion = prompt(opcionesTexto);

        if (materiaActual) {
            if (opcion === "1") {
                asignarMateriaBloque(td);
            } else if (opcion === "2") {
                eliminarBloque(dia, hora, td);
            }
        } else {
            if (opcion === "1") {
                asignarMateriaBloque(td);
            }
        }
    }

    // Asignar materia desde lista de materias en curso
    function asignarMateriaBloque(td) {
        if (!enCurso.length) {
            alert("No tienes materias en curso para asignar.");
            return;
        }

        const seleccion = prompt(
            "Selecciona la materia (número):\n" +
            enCurso.map((c, i) => `${i + 1}. ${getMateriaByCodigo(c).nombre}`).join('\n')
        );

        const index = parseInt(seleccion) - 1;
        if (isNaN(index) || index < 0 || index >= enCurso.length) return;

        const materia = getMateriaByCodigo(enCurso[index]);
        td.textContent = materia.nombre;
        td.style.backgroundColor = materia.color;

        guardarBloque(td.dataset.dia, td.dataset.hora, materia.codigo);
    }

    // Guardar un bloque
    function guardarBloque(dia, hora, codigoMateria) {
        horarioGuardado[dia] = horarioGuardado[dia] || {};
        horarioGuardado[dia][hora] = codigoMateria;
        localStorage.setItem('horario', JSON.stringify(horarioGuardado));
    }

    // Eliminar materia de un bloque
    function eliminarBloque(dia, hora, td) {
        if (!horarioGuardado[dia] || !horarioGuardado[dia][hora]) return;
        delete horarioGuardado[dia][hora];
        localStorage.setItem('horario', JSON.stringify(horarioGuardado));

        td.textContent = '';
        td.style.backgroundColor = '';
    }

    // Cargar horario guardado
    function cargarHorario() {
        Object.entries(horarioGuardado).forEach(([dia, horas]) => {
            Object.entries(horas).forEach(([hora, codigo]) => {
                const td = document.querySelector(`td[data-dia="${dia}"][data-hora="${hora}"]`);
                const materia = getMateriaByCodigo(codigo);
                if (td && materia) {
                    td.textContent = materia.nombre;
                    td.style.backgroundColor = materia.color;
                }
            });
        });
    }

    // Limpiar todo el horario
    function limpiarHorario() {
        if (confirm("¿Seguro que deseas borrar todo el horario?")) {
            horarioGuardado = {};
            localStorage.removeItem('horario');
            generarHorario();
        }
    }

    // Mostrar / ocultar el horario
    document.getElementById('abrir-horario').addEventListener('click', () => {
        const cont = document.getElementById('horario-container');
        const visible = cont.style.display === 'block';
        cont.style.display = visible ? 'none' : 'block';
        if (!visible) {
            generarHorario();
            cargarHorario();
        }
    });

    // Botón limpiar
    document.getElementById('limpiar-horario').addEventListener('click', limpiarHorario);

});
