/* NUMEROS PRIMOS
<h1>Numeros Primos dentro de un rango</h1>
    <div>
        <form onsubmit="mostrarSerie(event); return false;" method="get">
            <div>
                <label for="inicio">Ingrese el inicio de la serie</label>
                <input type="text" id="inicio" name="inicio">
            </div>
            <div>
                <label for="fin">Ingrese el fin de la serie </label>
                <input type="text" id="fin" name="fin">
            </div>
            <div><button id="boton">Mostrar serie</button></div>
            <div>
                <p id="serie"></p>
            </div>
            <div>
                <p id="totalnumprimos"></p>
            </div>
        </form>
    </div>
    <script src="js/funciones.js"></script>
................
function esPrimo(num) {
    if (num <= 1) return false;

    for (var i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

function mostrarSerie(event) {
    event.preventDefault();

    var inicio = parseInt(document.getElementById("inicio").value);
    var fin = parseInt(document.getElementById("fin").value);

    var primos = "";
    var contador = 0;

    for (var i = inicio; i <= fin; i++) {
        if (esPrimo(i)) {
            primos += i + " ";
            contador++;
        }
    }

    document.getElementById("serie").innerHTML = "Números primos: " + primos;
    document.getElementById("totalnumprimos").innerHTML = "Cantidad de números primos: " + contador;
}
*/

//suma de una matriz 2x2
function funciones(event) {
    event.preventDefault();
    let n1 = parseFloat(document.getElementById("numero1").value);
    let n2 = parseFloat(document.getElementById("numero2").value);
    let n3 = parseFloat(document.getElementById("numero3").value);
    let n4 = parseFloat(document.getElementById("numero4").value);

    let matriz = [
        [n1, n2],
        [n3, n4]
    ];
let suma = 0;
let texto = "Matriz: <br>";

//recorrer matriz
for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
        suma += matriz[i][j];
        texto += matriz[i][j] + " ";
    }
    texto += "<br>";
}
texto += "<br> Suma: " + suma;

document.getElementById("resultados").innerHTML = texto;
}

/*  resta
function funciones(event) {
    event.preventDefault();

    let n1 = parseFloat(document.getElementById("numero1").value);
    let n2 = parseFloat(document.getElementById("numero2").value);
    let n3 = parseFloat(document.getElementById("numero3").value);
    let n4 = parseFloat(document.getElementById("numero4").value);
    let n5 = parseFloat(document.getElementById("numero5").value);
    let n6 = parseFloat(document.getElementById("numero6").value);


    let matriz = [
        [n1, n2, n3],
        [n4, n5, n6]
    ];


     let resultados = matriz [0][0];
    let texto = "Matriz:<br>";

    for (let i = 0; i < matriz.length; i++) {
        for (let j = 0; j < matriz[i].length; j++) {
            texto += matriz[i][j] + " ";
            if(!(i===0&&j===0)){

                resultados-=matriz[i][j]
        }
    }
        texto += "<br>";
    }

    texto += "<br>resta: " + resultados;

    document.getElementById("resultados").innerHTML = texto;
 */
/* multiplicacion 
function funciones(event) {
    event.preventDefault();

    let n1 = parseFloat(document.getElementById("numero1").value);
    let n2 = parseFloat(document.getElementById("numero2").value);
    let n3 = parseFloat(document.getElementById("numero3").value);
    let n4 = parseFloat(document.getElementById("numero4").value);
    let n5 = parseFloat(document.getElementById("numero5").value);
    let n6 = parseFloat(document.getElementById("numero6").value);


    let matriz = [
        [n1, n2, n3],
        [n4, n5, n6]
    ];


     let resultados = matriz [1][1];
    let texto = "Matriz:<br>";

    for (let i = 0; i < matriz.length; i++)
     {
        for (let j = 0; j < matriz[i].length; j++) {
            resultados*=matriz[i][j]
            texto += matriz[i][j] + " ";


    }
        texto += "<br>";
    }

    texto += "<br>multiplicacion: " + resultados;

    document.getElementById("resultados").innerHTML = texto;
}
}
    */
/*division
function funciones(event) {
            event.preventDefault();

            let n1 = parseFloat(document.getElementById("numero1").value);
            let n2 = parseFloat(document.getElementById("numero2").value);
            let n3 = parseFloat(document.getElementById("numero3").value);
            let n4 = parseFloat(document.getElementById("numero4").value);
            let n5 = parseFloat(document.getElementById("numero5").value);
            let n6 = parseFloat(document.getElementById("numero6").value);


            let matriz = [
                [n1, n2, n3],
                [n4, n5, n6]
            ];


            let resultados = matriz[0][0];
            let texto = "Matriz:<br>";

            for (let i = 0; i < matriz.length; i++) {
                for (let j = 0; j < matriz[i].length; j++) {
                    texto += matriz[i][j] + " ";
                    if (!(i === 0 && j === 0)) {
                        if (matriz[i][j] === 0) {
                            document.getElementById ("resultados").innerHTML="error: No es divicible para 0 ";
                            return;

                        }
                        resultados /= matriz[i][j]
                    }
                }
                texto += "<br>";
            }

            texto += "<br>divicion: " + resultados;

            document.getElementById("resultados").innerHTML = texto;
        }
}
*/