const km = 42.5;
const minutos = 125;
const conversion = 0.621371;

const millas = Math.round(km * conversion * 100) / 100;

const horas = Math.floor(minutos / 60);
const minutosRestantes = minutos % 60;

const horasTotales = minutos / 60;
const velocidad = Math.round((km / horasTotales) * 10) / 10;

console.log(`Recorrido: ${km} km (${millas} mi) | Duración: ${horas} h ${minutosRestantes} min | Velocidad: ${velocidad} km/h`);