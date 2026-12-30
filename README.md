# ModelMix Lab

¿Vale la pena pagar por un plan antes de pedir una corrección de código? Prueba tres formas de repartir la misma tarea antes de desplegarla. AI Cost Audit compara flujos de clasificación y genera un informe. Aquí puedes cambiar la política de reintentos, rescate y presupuesto en vivo para explorar hipótesis.

## Primer minuto

Abre index.html con doble clic en un navegador moderno. En Terminal de macOS también puedes usar

```sh
cd ~/Documents/Codex-OpenSource-Lab/modelmix-lab
open index.html
```

Funciona sin conexión, servidor, claves ni instalación. Todos los números son sintéticos. La página no envía datos ni guarda cambios en una base de datos. Usa Restaurar demo para volver al inicio.

Imagina que corriges una función que suma precios. Debe pasar tres casos (lista vacía, un precio, varios precios). La simulación estima la probabilidad de pasar los tres juntos. No ejecuta código ni pruebas de esa función.

| Política inicial | Éxito | USD hipotéticos por éxito |
|---|---:|---:|
| Único | 97,75 % | 0,03059 |
| Equipo | 84 % | 0,02000 |
| Escalado | 98,4 % | 0,02187 |

Baja el tope de 0.08 a 0.03 USD. Ahora el plan y dos intentos cuestan 0.021 y el rescate demanda otros 0.0295. En el 16 % de las tareas el tope impide rescatar y Escalado queda igual que Equipo. Restaura la demo y cambia el éxito del ejecutor a 10 % para ver cuándo gana Único en costo por éxito.

## De dónde salen los números

Un token es un fragmento de texto. Por llamada se suman tokens de entrada × tarifa de entrada y tokens de salida × tarifa de salida, y se divide entre un millón. Puedes transcribir promedios anónimos de tus mediciones en cada perfil, sin incluir mensajes. No hay catálogo de precios ni importación automática.

- Único intenta resolver y repite tras fallar. Equipo paga una planificación inicial y usa un ejecutor por intento. Escalado añade un único rescate si todos los ejecutores fallan. Cada solución se valida pagando la batería completa.
- El tope es por tarea y ruta. Si el próximo paso completo no cabe, termina incluso si quedaría dinero para otro paso distinto. El plan puede gastarse sin llegar a ejecutar.
- Cada paso pesa según la probabilidad de llegar a él. Con un ejecutor al 60 % y un reintento hay 1 + 0.4 = 1.4 baterías esperadas. La espera suma segundos ponderados de modelos y pruebas. Intentos extra incluye el rescate.
- El costo por éxito divide el gasto esperado, incluidos fallos, por la probabilidad de éxito. Para Equipo resulta (0.007 + 1.4 × 0.007) / 0.84 = 0.02000 USD. Sin éxitos queda indefinido.
- El margen de equilibrio es costo por éxito de Único × probabilidad de éxito de la política menos su gasto medio. Equipo admite unos 0.00889 USD adicionales por tarea antes de empatar, si las probabilidades y los pasos financiados siguen iguales.

## Límites y verificación

Supone intentos independientes, tiempos y tokens fijos, ejecución secuencial y plan siempre disponible. El efecto de un plan malo debe reflejarse en el porcentaje del ejecutor. No estima colas, caché, errores correlacionados, revisión humana ni calidad fuera de las pruebas. Usa aritmética de punto flotante y redondea la vista. No garantiza ahorros.

Desde esta carpeta, con Node.js 22 para los seis casos de cálculo y Chrome en macOS para verificar la página con perfil temporal, ejecuta

```sh
node --test test.js
sh smoke.sh
```

La segunda prueba abre index.html#test, verifica los tres costos, cambia el tope a cero y restaura los valores. Debe mostrar «Interacción OK».

Licencia MIT. LINKEDIN.md contiene el borrador sin publicar.
