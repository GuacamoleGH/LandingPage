<div align="center">
  <img src="public/logos/guacamolegh.png" width="92" height="92" alt="">
  <h1>GuacamoleGH · Proyectos</h1>
  <p><strong>Soy Jose. Hago apps para coches, juegos y mi propio servidor.</strong></p>
  <p>
    <a href="https://guacamolegh.es/"><strong>Ver la web</strong></a>
    &nbsp; · &nbsp;
    <a href="https://hub.guacamolegh.es/">Ir al hub</a>
    &nbsp; · &nbsp;
    <a href="https://github.com/GuacamoleGH">Mi GitHub</a>
  </p>
</div>

## 🏁 Una vuelta por mis proyectos

Al bajar por la página, un punto menta recorre el circuito desde la salida hasta la meta. Pasa por Tachyon, cruza sobre Flags, Games y Raíces y termina después de Boxes. Cada proyecto se ilumina al pasar por su curva y recupera su color original si vuelves atrás.

En pantallas de menos de 1280 px, el recorrido sigue una recta en el margen izquierdo. Si tienes activada la reducción de movimiento, verás el trazado completo sin animaciones.

<a href="https://guacamolegh.es/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="capturas/escritorio-oscuro.png">
    <img src="capturas/escritorio-claro.png" width="100%" alt="Mi página de proyectos con el panel de Tachyon en Android y el circuito hasta Boxes">
  </picture>
</a>

## Del coche al ordenador

Con [Tachyon](https://github.com/GuacamoleGH/Tachyon) grabo vídeo desde el móvil Android y registro la velocidad y las revoluciones del motor. Después abro la sesión en [Tachyon Studio](https://github.com/GuacamoleGH/Tachyon-Studio-Rust) y elijo dónde colocar los indicadores sobre el vídeo.

La galería empieza con el [panel de Android](public/capturas/tachyon.png). Usa las flechas para ver el [editor de Studio](public/capturas/editor.png) y el [resumen de una sesión de prueba](public/capturas/resumen.png). Pulsa cualquier captura para ampliarla.

## 🗂️ Otros proyectos

| | Proyecto | Qué hace |
|:---:|:---|:---|
| <img src="public/logos/flags.png" width="30" alt=""> | [GuacamoleGH Flags](https://github.com/GuacamoleGH/Flags) | Adivina el país por su bandera. |
| <img src="public/logos/games.png" width="30" alt=""> | [GuacamoleGH Games](https://github.com/GuacamoleGH/Games) | Juega a Snake, Pong y otros clásicos en el navegador. [Ver una partida de Breakout](public/capturas/games.png). |
| <img src="public/logos/family-tree.png" width="30" alt=""> | [Family Tree Generator](https://github.com/GuacamoleGH/Family-Tree-Generator) | Crea tu árbol familiar y consulta los parentescos. |

## Boxes

| | Proyecto | Qué hace |
|:---:|:---|:---|
| <img src="public/logos/hyperx.png" width="30" alt=""> | [HyperX Battery Tray](https://github.com/GuacamoleGH/HyperX-Battery-Tray) | Consulta la batería de los HyperX Cloud III S Wireless en Windows. |
| <img src="public/logos/stream-deck.png" width="30" alt=""> | [Stream Deck Battery Plugin](https://github.com/GuacamoleGH/Stream-Deck-Battery-Plugin) | Muestra la batería del ratón o los auriculares en una tecla. |
| <img src="public/logos/atlas.png" width="30" alt=""> | [Atlas](https://github.com/GuacamoleGH/Atlas) | Organiza y puntúa películas, series y videojuegos. |
| <img src="public/logos/lubelogger.png" width="30" alt=""> | [Mantenimiento Coche](https://github.com/GuacamoleGH/Mantenimiento-Coche) | Anota revisiones, reparaciones y repostajes. |
| <img src="public/logos/share.png" width="30" alt=""> | [GuacamoleGH Share](https://github.com/GuacamoleGH/Share) | Envía archivos con enlaces que caducan. |

## 📱 En el móvil

La página recuerda el tema que elijas. Puedes abrir cualquiera de las capturas para verla a tamaño completo.

<p align="center">
  <a href="capturas/movil-oscuro.png"><img src="capturas/movil-oscuro.png" width="23%" alt="Versión móvil en modo oscuro"></a>
  &nbsp;&nbsp;
  <a href="capturas/movil-claro.png"><img src="capturas/movil-claro.png" width="23%" alt="Versión móvil en modo claro"></a>
</p>

<p align="center">
  <a href="capturas/escritorio-oscuro.png">Escritorio en modo oscuro</a>
  &nbsp; · &nbsp;
  <a href="capturas/escritorio-claro.png">Escritorio en modo claro</a>
</p>

## Desarrollo local

La web usa React, TypeScript y Vite. Con Node.js 22 actualizado, ejecuta estos comandos desde la raíz del repositorio.

```sh
npm ci
npm run dev
```

Los proyectos y la galería se configuran en [config.ts](src/data/config.ts). [Circuit.tsx](src/components/Circuit.tsx) calcula el trazado SVG a partir de la posición de las tarjetas. Los temas y el diseño adaptable están en [index.css](src/index.css).

Comprueba el código con `npm run lint` y `npm run build`. Para probar la compilación, ejecuta `npm run preview`. La [guía de despliegue](DEPLOY.md) explica cómo servir la web con Docker y Nginx.
