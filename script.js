let filasA = 2;
let columnasA = 2;

let filasB = 2;
let columnasB = 2;

// CREAR MATRICES

function crearMatriz(id, filas, columnas){

    let html = "<table>";

    for(let i=0;i<filas;i++){

        html += "<tr>";

        for(let j=0;j<columnas;j++){

            html += `
                <td>
                    <input type="text" value="0">
                </td>
            `;

        }

        html += "</tr>";

    }

    html += "</table>";

    document.getElementById(id).innerHTML = html;

}

function actualizarMatrices(){

    crearMatriz("matrizA", filasA, columnasA);

    crearMatriz("matrizB", filasB, columnasB);

}

// FILAS Y COLUMNAS

function agregarFila(matriz){

    if(matriz==="A"){

        filasA++;

    }

    else{

        filasB++;

    }

    actualizarMatrices();

}

function eliminarFila(matriz){

    if(matriz==="A" && filasA>1){

        filasA--;

    }

    if(matriz==="B" && filasB>1){

        filasB--;

    }

    actualizarMatrices();

}

function agregarColumna(matriz){

    if(matriz==="A"){

        columnasA++;

    }

    else{

        columnasB++;

    }

    actualizarMatrices();

}

function eliminarColumna(matriz){

    if(matriz==="A" && columnasA>1){

        columnasA--;

    }

    if(matriz==="B" && columnasB>1){

        columnasB--;

    }

    actualizarMatrices();

}

function parseInputValor(texto) {
    const valorTexto = String(texto).trim();
    if (valorTexto === "") return 0;

    // Si el usuario escribe una fracción del tipo 3/4, usarla como fracción exacta.
    if (/^[+-]?\d+\s*\/\s*\d+$/.test(valorTexto)) {
        try {
            return math.fraction(valorTexto.replace(/\s+/g, ''));
        } catch (error) {
            return 0;
        }
    }

    const numero = Number(valorTexto);
    if (Number.isFinite(numero)) return numero;
    return 0;
}

function formatNumber(valor) {
    if (valor && typeof valor === "object" && valor.hasOwnProperty("n") && valor.hasOwnProperty("d")) {
        return math.format(valor, { fraction: 'ratio' });
    }
    if (typeof valor !== "number" || Number.isNaN(valor) || !Number.isFinite(valor)) return "0";
    const redondeado = Math.round(valor * 1000) / 1000;
    if (Math.abs(redondeado - Math.trunc(redondeado)) < 1e-9) return String(Math.trunc(redondeado));
    let texto = redondeado.toFixed(3);
    texto = texto.replace(/\.0+$/, "");
    texto = texto.replace(/(\.\d*?)0+$/, "$1");
    return texto;
}

function convertirAFraction(valor) {
    if (valor && typeof valor === "object" && valor.hasOwnProperty("n") && valor.hasOwnProperty("d")) {
        return valor;
    }
    return math.fraction(String(valor));
}

function copiarMatrizFracciones(matriz) {
    return matriz.map(fila => fila.map(valor => convertirAFraction(valor)));
}

function isZero(valor) {
    return math.equal(valor, 0);
}

function obtenerMatriz(id, filas, columnas){

    const inputs = document.querySelectorAll(`#${id} input`);

    let matriz = [];

    let index = 0;

    for(let i=0;i<filas;i++){

        let fila = [];

        for(let j=0;j<columnas;j++){

            const input = inputs[index];
            const valor = parseInputValor(input.value);
            if (String(input.value).trim() === "" || !Number.isFinite(Number(input.value))) {
                input.value = formatNumber(valor);
            }
            fila.push(valor);
            index++;

        }

        matriz.push(fila);

    }

    return matriz;

}

// RESULTADO

function mostrarResultado(matriz){

    let html = "<table>";

    matriz.forEach(fila=>{

        html += "<tr>";

        fila.forEach(valor=>{

            html += `
                <td>
                    <input
                    type="text"
                    readonly
                    value="${formatNumber(valor)}">
                </td>
            `;

        });

        html += "</tr>";

    });

    html += "</table>";

    document.getElementById("resultado").innerHTML = html;

}

// SUMA

function sumarMatrices() {
    const A = obtenerMatriz("matrizA", filasA, columnasA);
    const B = obtenerMatriz("matrizB", filasB, columnasB);

    if (filasA !== filasB || columnasA !== columnasB) {
        document.getElementById("resultado").innerHTML = "<p>Las matrices deben tener la misma dimensión para sumar.</p>";
        document.getElementById("formula").innerHTML = "C(i,j)=A(i,j)+B(i,j)";
        document.getElementById("pasos").innerHTML = "Cada elemento de la matriz resultante se obtiene sumando el elemento correspondiente de A y B.";
        return;
    }

    const resultado = math.add(A, B);
    mostrarResultado(resultado);
    document.getElementById("formula").innerHTML = "C(i,j)=A(i,j)+B(i,j)";

    let pasos = "<strong>Paso 1:</strong> Matriz A:<br>" + crearTablaMatriz(A);
    pasos += "<br><strong>Paso 2:</strong> Matriz B:<br>" + crearTablaMatriz(B);
    pasos += "<br><strong>Paso 3:</strong> Sumar cada elemento correspondiente:<br>";

    for (let i = 0; i < A.length; i++) {
        for (let j = 0; j < A[0].length; j++) {
            pasos += `C[${i + 1},${j + 1}] = ${formatNumber(A[i][j])} + ${formatNumber(B[i][j])} = ${formatNumber(resultado[i][j])}<br>`;
        }
        pasos += "<br>";
    }

    pasos += "<strong>Resultado:</strong><br>" + crearTablaMatriz(resultado);
    document.getElementById("pasos").innerHTML = pasos;
}

function restarMatrices() {
    const A = obtenerMatriz("matrizA", filasA, columnasA);
    const B = obtenerMatriz("matrizB", filasB, columnasB);

    if (filasA !== filasB || columnasA !== columnasB) {
        document.getElementById("resultado").innerHTML = "<p>Las matrices deben tener la misma dimensión para restar.</p>";
        document.getElementById("formula").innerHTML = "C(i,j)=A(i,j)-B(i,j)";
        document.getElementById("pasos").innerHTML = "Cada elemento de la matriz resultante se obtiene restando el elemento correspondiente de B del de A.";
        return;
    }

    const resultado = math.subtract(A, B);
    mostrarResultado(resultado);
    document.getElementById("formula").innerHTML = "C(i,j)=A(i,j)-B(i,j)";

    let pasos = "<strong>Paso 1:</strong> Matriz A:<br>" + crearTablaMatriz(A);
    pasos += "<br><strong>Paso 2:</strong> Matriz B:<br>" + crearTablaMatriz(B);
    pasos += "<br><strong>Paso 3:</strong> Restar elemento a elemento:<br>";

    for (let i = 0; i < A.length; i++) {
        for (let j = 0; j < A[0].length; j++) {
            pasos += `C[${i + 1},${j + 1}] = ${formatNumber(A[i][j])} - ${formatNumber(B[i][j])} = ${formatNumber(resultado[i][j])}<br>`;
        }
        pasos += "<br>";
    }

    pasos += "<strong>Resultado:</strong><br>" + crearTablaMatriz(resultado);
    document.getElementById("pasos").innerHTML = pasos;
}

function multiplicarMatrices() {
    const A = obtenerMatriz("matrizA", filasA, columnasA);
    const B = obtenerMatriz("matrizB", filasB, columnasB);

    if (columnasA !== filasB) {
        document.getElementById("resultado").innerHTML = "<p>Para multiplicar, el número de columnas de A debe coincidir con el número de filas de B.</p>";
        document.getElementById("formula").innerHTML = "C(i,j)=Σ A(i,k)×B(k,j)";
        document.getElementById("pasos").innerHTML = "Cada elemento de C se obtiene multiplicando los elementos de la fila de A por los de la columna de B y sumando los resultados.";
        return;
    }

    const resultado = math.multiply(A, B);
    mostrarResultado(resultado);
    document.getElementById("formula").innerHTML = "C(i,j)=Σ A(i,k)×B(k,j)";

    let pasos = "<strong>Paso 1:</strong> Matriz A:<br>" + crearTablaMatriz(A);
    pasos += "<br><strong>Paso 2:</strong> Matriz B:<br>" + crearTablaMatriz(B);
    pasos += "<br><strong>Paso 3:</strong> Calcular cada elemento de la matriz resultante:<br>";

    for (let i = 0; i < resultado.length; i++) {
        for (let j = 0; j < resultado[0].length; j++) {
            let pasoElemento = `C[${i + 1},${j + 1}] = `;
            let suma = 0;
            for (let k = 0; k < columnasA; k++) {
                pasoElemento += `${formatNumber(A[i][k])}×${formatNumber(B[k][j])}`;
                suma += A[i][k] * B[k][j];
                if (k < columnasA - 1) pasoElemento += " + ";
            }
            pasoElemento += ` = ${formatNumber(suma)}<br>`;
            pasos += pasoElemento;
        }
        pasos += "<br>";
    }

    pasos += "<strong>Resultado:</strong><br>" + crearTablaMatriz(resultado);
    document.getElementById("pasos").innerHTML = pasos;
}

// DETERMINANTE

function determinante(matriz) {
    let A;
    if (matriz === "A") {
        A = obtenerMatriz("matrizA", filasA, columnasA);
    } else {
        A = obtenerMatriz("matrizB", filasB, columnasB);
    }

    if (A.length !== A[0].length) {
        document.getElementById("resultado").innerHTML = "<p>La matriz debe ser cuadrada para calcular el determinante.</p>";
        document.getElementById("formula").innerHTML = "det(A)=\sum_{j=1}^{n} (-1)^{1+j} a_{1j} det(M_{1j})";
        document.getElementById("pasos").innerHTML = "El determinante solo está definido para matrices cuadradas. Ajusta filas y columnas para que sean iguales.";
        return;
    }

    const resultado = math.det(A);
    document.getElementById("resultado").innerHTML = `<h2>${formatNumber(resultado)}</h2>`;
    document.getElementById("formula").innerHTML = "det(A)=ad-bc (para 2×2)";
    let pasos = "<strong>Paso 1:</strong> Mostrar la matriz.<br>" + crearTablaMatriz(A);

    if (A.length === 2) {
        const a = A[0][0];
        const b = A[0][1];
        const c = A[1][0];
        const d = A[1][1];
        const diagonal1 = a * d;
        const diagonal2 = b * c;

        pasos += `<br><strong>Paso 2:</strong> Multiplicar la diagonal principal.<br>`;
        pasos += `${formatNumber(a)} × ${formatNumber(d)} = ${formatNumber(diagonal1)}<br><br>`;
        pasos += `<strong>Paso 3:</strong> Multiplicar la diagonal secundaria.<br>`;
        pasos += `${formatNumber(b)} × ${formatNumber(c)} = ${formatNumber(diagonal2)}<br><br>`;
        pasos += `<strong>Paso 4:</strong> Restar los resultados.<br>`;
        pasos += `${formatNumber(diagonal1)} - ${formatNumber(diagonal2)} = ${formatNumber(resultado)}<br><br>`;
        pasos += `El determinante final es ${formatNumber(resultado)}.`;
    } else {
        pasos += `<br>Para matrices de mayor tamaño, se puede usar eliminación por filas o expansión por cofactores. La matriz se reduce paso a paso hasta quedar triangular, luego se multiplican los elementos de la diagonal principal.`;
    }

    document.getElementById("pasos").innerHTML = pasos;
}

// TRANSPUESTA

function transpuesta(matriz) {
    let A;
    if (matriz === "A") {
        A = obtenerMatriz("matrizA", filasA, columnasA);
    } else {
        A = obtenerMatriz("matrizB", filasB, columnasB);
    }

    const resultado = math.transpose(A);
    mostrarResultado(resultado);
    document.getElementById("formula").innerHTML = "Aᵀ(i,j)=A(j,i)";

    let pasos = "<strong>Paso 1:</strong> Matriz original:<br>" + crearTablaMatriz(A);
    pasos += "<br><strong>Paso 2:</strong> Cambiar filas por columnas. Cada elemento en fila i y columna j se mueve a fila j y columna i.<br>";
    pasos += "<br><strong>Paso 3:</strong> Matriz transpuesta:<br>" + crearTablaMatriz(resultado);
    pasos += "<br>El resultado es la matriz original con filas convertidas en columnas.";

    document.getElementById("pasos").innerHTML = pasos;
}

// INVERSA

function inversa(matriz) {
    let A;
    if (matriz === "A") {
        A = obtenerMatriz("matrizA", filasA, columnasA);
    } else {
        A = obtenerMatriz("matrizB", filasB, columnasB);
    }

    if (A.length !== A[0].length) {
        document.getElementById("resultado").innerHTML = "<p>La inversa solo existe para matrices cuadradas.</p>";
        document.getElementById("formula").innerHTML = "A⁻¹=(1/det(A))×Adj(A)";
        document.getElementById("pasos").innerHTML = "Primero asegúrate de que la matriz sea cuadrada y tenga determinante distinto de cero.";
        return;
    }

    const detA = math.det(A);
    if (detA === 0) {
        document.getElementById("resultado").innerHTML = "<p>La matriz no tiene inversa porque su determinante es 0.</p>";
        document.getElementById("formula").innerHTML = "A⁻¹ no existe si det(A)=0";
        document.getElementById("pasos").innerHTML = "Si el determinante es cero, la matriz es singular y no tiene inversa.";
        return;
    }

    const cofactores = calcularMatrizCofactores(A);
    const adjunta = math.transpose(cofactores);
    const factor = 1 / detA;
    const resultado = math.multiply(factor, adjunta);
    mostrarResultado(resultado);
    document.getElementById("formula").innerHTML = "A⁻¹=(1/det(A))×Adj(A)";

    let pasos = "<strong>Paso 1:</strong> Matriz original:<br>" + crearTablaMatriz(A);
    pasos += ` <br><strong>Paso 2:</strong> Calcular el determinante det(A) = ${formatNumber(detA)}.<br>`;
    pasos += `<br><strong>Paso 3:</strong> Calcular la matriz de cofactores. Este método funciona para matrices 2×2, 3×3, 4×4 y en general cualquier matriz cuadrada n×n. Para cada elemento de la matriz:<br>`;
    pasos += `1) Eliminar la fila y la columna donde está ese elemento.<br>`;
    pasos += `2) Con la matriz que queda (llamada menor), calcular su determinante.<br>`;
    pasos += `3) Multiplicar ese determinante por el signo (-1) elevado a la suma de la fila y la columna del elemento.<br>`;
    pasos += `   Si la suma de fila+columna es par, el signo es +1; si es impar, el signo es -1.<br>`;
    pasos += `   Por ejemplo: fila 1, columna 1 → 1 + 1 = 2; fila 1, columna 2 → 1 + 2 = 3; fila 2, columna 1 → 2 + 1 = 3; fila 2, columna 2 → 2 + 2 = 4.<br>`;
    pasos += `   Esos son los exponentes que aparecen en (-1)<sup>fila+columna</sup>.<br><br>`;
    pasos += detallarCofactores(A);
    pasos += `<br><strong>Paso 4:</strong> Matriz de cofactores:<br>` + crearTablaMatriz(cofactores);
    pasos += `<br><strong>Paso 5:</strong> Transponer la matriz de cofactores para obtener la matriz adjunta.<br>`;
    pasos += crearTablaMatriz(adjunta);
    pasos += `<br><strong>Paso 6:</strong> Multiplicar cada elemento de la adjunta por 1/det(A).<br>`;
    pasos += `Factor de escala = 1 / ${formatNumber(detA)} = ${formatNumber(factor)}.<br>`;
    pasos += "<strong>Resultado:</strong><br>" + crearTablaMatriz(resultado);

    document.getElementById("pasos").innerHTML = pasos;
}

function detallarCofactores(A) {
    let html = "";
    const n = A.length;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            const menor = crearSubmatriz(A, i, j);
            const detMenor = math.det(menor);
            const signo = ((i + j) % 2 === 0) ? 1 : -1;
            const cofactor = signo * detMenor;
            html += `<strong>Cofactor c${i + 1}${j + 1}:</strong> eliminar la fila ${i + 1} y la columna ${j + 1}.<br>`;
            html += `Menor:<br>` + crearTablaMatriz(menor);
            html += `det(menor) = ${formatNumber(detMenor)}. `;
            html += `Signo = ${signo} porque (-1)<sup>${i + 1} + ${j + 1}</sup> = (-1)<sup>${i + j + 2}</sup> = ${signo}.<br>`;
            html += `Cofactor = ${formatNumber(signo)} × ${formatNumber(detMenor)} = ${formatNumber(cofactor)}.<br>`;
            html += `Esto significa que el determinante del menor se mantiene o cambia de signo según la posición del elemento.<br><br>`;
        }
    }
    html += `Este proceso se repite para cada elemento de la matriz original. Una vez que todos los cofactores están listos, se forma la matriz de cofactores completa.`;
    return html;
}

// GAUSS

function crearTablaMatriz(matriz) {
    let html = '<table class="step-matrix">';
    matriz.forEach(fila => {
        html += '<tr>';
        fila.forEach(valor => {
            html += `<td>${formatNumber(valor)}</td>`;
        });
        html += '</tr>';
    });
    html += '</table>';
    return html;
}

function crearSubmatriz(matriz, fila, columna) {
    const resultado = [];
    for (let i = 0; i < matriz.length; i++) {
        if (i === fila) continue;
        const nuevaFila = [];
        for (let j = 0; j < matriz[i].length; j++) {
            if (j === columna) continue;
            nuevaFila.push(matriz[i][j]);
        }
        resultado.push(nuevaFila);
    }
    return resultado;
}

function calcularMatrizCofactores(A) {
    const n = A.length;
    const cofactores = [];
    for (let i = 0; i < n; i++) {
        const filaCofactores = [];
        for (let j = 0; j < n; j++) {
            const menor = crearSubmatriz(A, i, j);
            const detMenor = math.det(menor);
            const signo = ((i + j) % 2 === 0) ? 1 : -1;
            filaCofactores.push(signo * detMenor);
        }
        cofactores.push(filaCofactores);
    }
    return cofactores;
}

function copiarMatriz(matriz) {
    return matriz.map(fila => fila.slice());
}

function gauss(matriz) {
    let A;
    if (matriz === "A") {
        A = obtenerMatriz("matrizA", filasA, columnasA);
    } else {
        A = obtenerMatriz("matrizB", filasB, columnasB);
    }

    if (A.length === 0 || A[0].length === 0) {
        document.getElementById("formula").innerHTML = "La matriz está vacía.";
        document.getElementById("pasos").innerHTML = "Ingresa valores numéricos en la matriz y vuelve a intentar.";
        return;
    }

    const m = copiarMatrizFracciones(A);
    const pasos = [];
    pasos.push('<strong>Paso 1:</strong> Matriz inicial. Empezamos por la primera columna y buscamos el primer pivote no cero.<br>' + crearTablaMatriz(m));

    let filaPivote = 0;
    for (let columna = 0; columna < m[0].length && filaPivote < m.length; columna++) {
        let filaNoCero = filaPivote;
        while (filaNoCero < m.length && isZero(m[filaNoCero][columna])) {
            filaNoCero++;
        }
        if (filaNoCero === m.length) {
            pasos.push(`<strong>Paso ${pasos.length + 1}:</strong> No hay ningún pivote distinto de cero en la columna ${columna + 1}, se pasa a la siguiente columna.`);
            continue;
        }

        if (filaNoCero !== filaPivote) {
            const temp = m[filaPivote];
            m[filaPivote] = m[filaNoCero];
            m[filaNoCero] = temp;
            pasos.push(`<strong>Paso ${pasos.length + 1}:</strong> Intercambiar la fila ${filaPivote + 1} con la fila ${filaNoCero + 1} para obtener un pivote no cero.<br>` + crearTablaMatriz(m));
        }

        const pivote = m[filaPivote][columna];
        pasos.push(`<strong>Paso ${pasos.length + 1}:</strong> El pivote en fila ${filaPivote + 1}, columna ${columna + 1} es ${formatNumber(pivote)}.`);

        for (let fila = filaPivote + 1; fila < m.length; fila++) {
            const valor = m[fila][columna];
            if (isZero(valor)) {
                pasos.push(`<strong>Paso ${pasos.length + 1}:</strong> Ya hay un cero en fila ${fila + 1}, columna ${columna + 1}, no se necesita cambiar esta fila.`);
                continue;
            }
            const factor = math.divide(valor, pivote);
            const antes = m[fila].map(formatNumber).join(', ');
            pasos.push(`<strong>Paso ${pasos.length + 1}:</strong> Queremos convertir el valor ${formatNumber(valor)} en la columna ${columna + 1} de la fila ${fila + 1} en cero. Para lograrlo restamos ${formatNumber(factor)} veces la fila ${filaPivote + 1} a esa fila, porque:` +
                `<br>${formatNumber(valor)} - ${formatNumber(factor)} × ${formatNumber(pivote)} = 0.<br>` +
                `Así el valor bajo el pivote desaparece sin cambiar el pivote ni la forma escalonada de la matriz.`);
            for (let k = columna; k < m[0].length; k++) {
                m[fila][k] = math.subtract(m[fila][k], math.multiply(factor, m[filaPivote][k]));
            }
            const despues = m[fila].map(formatNumber).join(', ');
            pasos.push(`Antes: [${antes}]<br>` +
                `Después: [${despues}]<br>` +
                crearTablaMatriz(m));
        }

        filaPivote++;
    }

    document.getElementById("formula").innerHTML = "Fila_j = Fila_j - (valor/pivote) × Fila_i";
    document.getElementById("pasos").innerHTML = pasos.join('<br>');
    mostrarResultado(m);
}

// INICIAR

actualizarMatrices();
