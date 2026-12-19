// 1. Función flecha
const esDigito = (caracter) => {
 return caracter >= "0" && caracter <= "9";
};

// 2. Declaración de función
function valorCaracter(caracter, posicion){
 if(caracter.toUpperCase() === "x" && posicion === 9){
    return 10;
 }

 if(esDigito(caracter)){
    return Number(caracter);
 }

  return null;
}

// 3. Declaración de función
function esIsbn10Valido(isbn){
    if (isbn.length !== 10) {
        return false;
    }

    let suma = 0;

    for (let i =0; i < isbn.length; i++) {
        const valor = valorCaracter(isbn[i], i);

        if (valor === null){
            return false;
        }

        suma += valor * (10 - i);
    }
 
    return suma % 11 === 0;
}

// ===================================
// PRUEBAS DE esDigito
// ===================================

console.log("--- Pruebas de esDigito ---");

console.log(esDigito("5")); // true
console.log(esDigito("X")); // false
console.log(esDigito("0")); // true
console.log(esDigito("9")); // true


// ===================================
// PRUEBAS DE valorCaracter
// ===================================

console.log("--- Pruebas de valorCaracter ---");

console.log(valorCaracter("5", 0)); // 5
console.log(valorCaracter("X", 9)); // 10
console.log(valorCaracter("X", 5)); // null
console.log(valorCaracter("A", 3)); // null


// ===================================
// PRUEBAS DE esIsbn10Valido
// ===================================

console.log("--- Pruebas de esIsbn10Valido ---");

console.log(esIsbn10Valido("0306406152")); // true
console.log(esIsbn10Valido("123456789X")); // true
console.log(esIsbn10Valido("0306406153")); // false
console.log(esIsbn10Valido("12345")); // false
console.log(esIsbn10Valido("X123456789")); // false


// ===================================
// DOS CASOS PROPIOS
// ===================================

console.log("--- Casos propios ---");

console.log(esIsbn10Valido("0000000000")); // true
console.log(esIsbn10Valido("0000000001")); // false



