# Rueda Libre - parte javascript

## Descripción
Programa que transforma los datos de una salida de ciclismo en un resumen legible. Calcula la conversión de kilómetros a millas, la duración en horas y minutos y la velocidad promedio.

## Análisis del problema

**Entradas:**
- km: kilómetros recorridos.
- minutos: duración total en minutos.

**Fórmulas:**

1. Conversión a millas:
   `millas = km * 0.621371`

2. Redondeo a dos decimales:
   `millas = Math.round(millas * 100) / 100`

3. Horas completas:
   `horas = Math.floor(minutos / 60)`

4. Minutos restantes:
   `minutosRestantes = minutos % 60`

5. Conversión de minutos a horas:
   `horasTotales = minutos / 60`

6. Velocidad promedio:
   `velocidad = km / horasTotales`

7. Redondeo de velocidad a un decimal:
   `velocidad = Math.round(velocidad * 10) / 10`

## Pruebas realizadas

**Prueba 1**
- Entrada: km = 42.5, minutos = 125.
- Resultado: Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h.

**Prueba 2**
- Entrada: km = 10, minutos = 60.
- Resultado: Recorrido: 10 km (6.21 mi) | Duración: 1 h 0 min | Velocidad: 10 km/h.

**Prueba 3 (caso borde)**
- Entrada: km = 0, minutos = 45.
- Resultado: Recorrido: 0 km (0 mi) | Duración: 0 h 45 min | Velocidad: 0 km/h.

## Conceptos practicados

- Declaración de variables con const.
- Tipos de datos numéricos.
- Operadores aritméticos.
- Math.round().
- Math.floor().
- Operador módulo (%).
- Template literals.
- Uso de console.log().
