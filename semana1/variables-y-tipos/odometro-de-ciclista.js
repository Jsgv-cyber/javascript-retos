const km = 42.5;
const minutos = 125;

const factorConversion = 0.621371;

// Convertir kilómetros a millas
const millas = km * factorConversion;

// Convertir minutos a horas
const horas = Math.floor(minutos / 60);
const minutosRestantes = minutos % 60;

// Calcular velocidad promedio en km/h
let velocidad = 0;

if (minutos > 0) {
    velocidad = km / (minutos / 60);
}

// Mostrar resultados
console.log(`Recorrido: ${km} km (${millas.toFixed(2)} mi)`);
console.log(`Duración: ${horas} h ${minutosRestantes} min`);
console.log(`Velocidad: ${velocidad.toFixed(1)} km/h`);