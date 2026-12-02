# Calculador BMI

[Haz click para ver una demo de la app](https://demo.100jsprojects.com/bmi-calculator).

![bmi](bmicalc.jpg)

Calcula el índice de masa corporal (IMC) a partir de la altura en centímetros y el peso en kilogramos. Conservamos la interfaz original; el botón **Compute BMI** envía ahora el formulario. Completa `index.js`.

## Qué debe hacer

1. Leer la altura en cm y el peso en kg.
2. Convertir la altura a metros y calcular `peso / (alturaEnMetros * alturaEnMetros)`.
3. Mostrar el IMC con dos decimales en `#bmi-result` y la condición de peso en `#weight-condition`.
4. Evitar que el formulario recargue la página.

| IMC | Texto que se muestra |
| --- | --- |
| Menos de 18,5 | Under weight |
| Desde 18,5 hasta menos de 25 | Normal weight |
| Desde 25 hasta menos de 30 | Overweight |
| 30 o más | Obesity |

## Pistas

Recupera el formulario (`#bmi-form`), los campos (`#height` y `#weight`) y las dos salidas. Asocia `submit` al **formulario**, no `click` al botón:

```js
formulario.addEventListener("submit", function (event) {
  event.preventDefault(); // Evita el envío normal y la recarga.
  // Lee los valores, calcula y actualiza las salidas.
});
```

El valor de un `<input>` se lee con `.value` y llega como texto, incluso si es `type="number"`. Puedes convertirlo con `Number()` antes de calcular. Como `#bmi-result` también es un `<input>`, escribe ahí con `.value`; para el `<span id="weight-condition">`, usa `.textContent`.

Prueba los valores iniciales (180 cm y 80 kg), un caso de cada categoría y los límites 18,5, 25 y 30. El IMC es una medida orientativa y no una evaluación médica individual.

## Ayuda con IA

Antes de preguntar a ChatGPT, copia y pega **todo** el contenido de [PROMPT-PARA-IA.md](PROMPT-PARA-IA.md). Te guiará con pistas sin entregarte la solución.

## Créditos

Adaptado del [BMI Calculator de 100 JS Projects](https://www.100jsprojects.com/project/bmi-calculator).
