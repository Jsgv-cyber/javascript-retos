const N = 20;

let parejas = "";
let cantidadParejas = 0;
let operaciones = 0;

if (!Number.isInteger(N) || N < 2 || N > 100000) {

    console.log("Entrada inválida: N debe ser un entero mayor o igual a 2 y no superar 100000");

} else {

    for (let n = 2; n <= N; n++) {

        // Suponemos que n es primo
        let esPrimo = true;

        // Comprobamos si n tiene divisores
        for (let d = 2; d * d <= n; d++) {

            operaciones++;

            if (n % d === 0) {
                esPrimo = false;
                break;
            }
        }

        // Si n no es primo, pasamos al siguiente número
        if (!esPrimo) {
            continue;
        }

        // Si n + 2 supera el límite, pasamos al siguiente número
        if (n + 2 > N) {
            continue;
        }

        // Suponemos que n + 2 es primo
        let segundoEsPrimo = true;

        // Comprobamos si n + 2 tiene divisores
        for (let d = 2; d * d <= n + 2; d++) {

            operaciones++;

            if ((n + 2) % d === 0) {
                segundoEsPrimo = false;
                break;
            }
        }

        // Si ambos son primos, encontramos una pareja de primos gemelos
        if (segundoEsPrimo) {
            parejas += `(${n}, ${n + 2}) `;
            cantidadParejas++;
        }
    }

    console.log("Parejas de primos gemelos:", parejas || "Ninguna");
    console.log("Cantidad de parejas:", cantidadParejas);
    console.log("Operaciones realizadas:", operaciones);
}