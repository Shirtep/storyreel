<p align="center">
  <img alt="licencia" src="https://img.shields.io/badge/licencia-MIT-eb6834?style=flat-square">
  <img alt="funciona en tu navegador" src="https://img.shields.io/badge/funciona%20en-tu%20navegador-e7ed67?style=flat-square">
  <img alt="sin instalación" src="https://img.shields.io/badge/instalación-ninguna-3987e5?style=flat-square">
  <img alt="no oficial" src="https://img.shields.io/badge/no%20oficial-comunidad-555?style=flat-square">
</p>

<p align="center">
  <a href="#cómo-usarlo">Uso</a> ·
  <a href="#exportar-a-video">Exportar</a> ·
  <a href="#qué-admite">Qué admite</a> ·
  <a href="#idiomas">Idiomas</a> ·
  <a href="#apoyar-el-proyecto">Apoyar</a> ·
  <a href="README.md">🇬🇧 English</a>
</p>

# Storyreel

**Reproduce storyboards de osu! en tu navegador y expórtalos como video a la resolución que quieras.**

Suelta un mapa `.osz` en la página y su storyboard se reproduce con la canción: sprites, animaciones, el video incrustado y el fondo. No muestra círculos, notas ni cursor, solo la animación. Cuando te guste lo que ves, expórtalo a MP4 o WebM, de 720p a 8K y hasta 120 fps.

No se sube nada. El mapa se lee, se dibuja y se codifica en tu propio equipo.

<p align="center"><b><a href="https://shirtep.github.io/storyreel/">▶ Abrir Storyreel en tu navegador</a></b></p>

<p align="center"><a href="https://ko-fi.com/shirtep"><img src="https://ko-fi.com/img/githubbutton_sm.svg" alt="Apóyame en Ko-fi"></a></p>

> [!NOTE]
> Storyreel es un proyecto de fans **no oficial**. No lo hace, respalda ni revisa ppy. "osu!" es una marca de ppy Pty Ltd y se menciona aquí solo para decir con qué funciona Storyreel.

<p align="center">
  <img src="docs/home.png" alt="Pantalla inicial con un mapa abierto: título, artista, cantidad de sprites, aviso de epilepsia y un botón para reproducir, con un recuadro debajo para abrir otro mapa" width="49%">
  <img src="docs/export.png" alt="Diálogo de exportación: resolución, ancho y alto, fotogramas por segundo, formato, calidad, tramo y audio" width="49%">
</p>

## Lo principal

| Función | Qué obtienes |
|---|---|
| 🎬 **Solo el storyboard** | La animación sin el juego: ni objetos, ni teclas, ni cursor. |
| 📼 **Exportar a video** | MP4 (H.264, H.265, AV1) o WebM (VP9), de 64 px hasta el límite de tu tarjeta gráfica, de 24 a 120 fps, con el audio de la canción. |
| 🎯 **Fotograma exacto** | Al exportar, cada fotograma se dibuja en su instante exacto, por pesado que sea el storyboard: el video nunca salta ni repite un fotograma. |
| 🎞️ **Video incrustado** | Los mapas con video de intro o de fondo lo reproducen sincronizado, y también queda en el archivo exportado. |
| 🔒 **100 % local** | Tu mapa nunca sale de tu equipo: sin subidas, sin estadísticas. Si lo descargas, funciona también sin conexión. |
| 🌐 **5 idiomas** | English, 日本語, 简体中文, 한국어 y Español. Es fácil añadir más. |

## Cómo usarlo

1. **Ábrelo** en **[shirtep.github.io/storyreel](https://shirtep.github.io/storyreel/)** con Chrome, Edge, Brave, Opera o Firefox.
2. **O úsalo sin conexión.** En esta página, pulsa **Code → Download ZIP** y descomprímelo, o `git clone https://github.com/Shirtep/storyreel`, y abre `index.html`. Deja las carpetas `locales/` y `vendor/` junto a él.
3. **Abre un mapa.** Suelta un archivo `.osz` en la página, o pulsa **elige un archivo…**. Si el set tiene varias dificultades, Storyreel elige la más completa y puedes cambiarla en el menú **Dificultad**.
4. **Reprodúcelo.** Pulsa **Reproducir** (o Enter). **← Inicio** (o Esc) te devuelve a la pantalla inicial, donde puedes continuar, cambiar de dificultad o abrir otro mapa.

### Teclado

| Tecla | Acción |
|---|---|
| Enter | Reproducir, en la pantalla inicial |
| Espacio | Reproducir / pausar |
| ← / → | Retroceder / avanzar 5 segundos |
| Esc | Volver a la pantalla inicial |
| E | Exportar como video |
| F | Pantalla completa |
| C | Ver los comandos del storyboard que se están ejecutando |

## Exportar a video

Pulsa **exportar** (o E) mientras reproduces. Eliges:

- **Resolución:** valores de 1280×720 a 7680×4320, 4:3, vertical 1080×1920 o cualquier tamaño a medida. Los storyboards 4:3 quedan centrados en 16:9, como los muestra osu!.
- **Fotogramas por segundo:** 24, 30, 60 o 120.
- **Formato:** MP4 con H.264, H.265 o AV1, o WebM con VP9. La lista solo ofrece lo que tu navegador y tu tarjeta gráfica pueden codificar a ese tamaño.
- **Calidad:** normal, alta o máxima. El diálogo estima el peso del archivo antes de empezar.
- **Tramo:** la canción entera o solo una parte. Puede empezar antes de 0:00 en los storyboards con intro.
- **Audio:** AAC en MP4, Opus en WebM.

Con una tarjeta gráfica de gama media, una canción de 7:30 se exportó a 1080p60 en unos dos minutos, más rápido que el tiempo real. En Chrome, Edge y Brave eliges primero dónde guardar el archivo y se va escribiendo en el disco. En Firefox se descarga al terminar.

> [!IMPORTANT]
> Los mapas pertenecen a sus mappers, y las canciones a sus artistas. Si publicas un video exportado, dales el crédito y respeta sus derechos.

## Qué admite

Storyreel sigue las reglas de storyboard de osu!lazer (su código fuente fue la referencia) y se probó con varios storyboards grandes, de decenas de miles de sprites.

**Admite**
- Sprites y animaciones en las capas Background, Pass, Foreground y Overlay, en 16:9 (widescreen) y 4:3.
- Todos los comandos: `F`, `M`, `MX`, `MY`, `S`, `V`, `R`, `C` y `P` (mezcla aditiva y volteos), con las 35 curvas de easing, los bucles `L` y `[Variables]`.
- Las rarezas de osu! que usan los storyboards: el alfa mayor que 1 que da la vuelta para hacer parpadeos, el valor inicial que vale antes de que empiece el comando, la escala negativa que voltea el sprite.
- Los triggers `T` de sonidos de golpe (`HitSound…`) y `HitObjectHit`, como si el mapa se jugara perfecto.
- El video incrustado (`.mp4` y los formatos que tu navegador pueda abrir), incluidos los comandos `F` y `S` sobre él.
- Mapas viejos: rutas de imagen sin extensión y videos SD con sus colores originales.

**No admite**
- Videos que el navegador no puede abrir: `.avi`, `.flv` y `.wmv` son comunes en mapas viejos. Storyreel lo avisa y muestra el fondo en su lugar.
- Los sonidos del storyboard (eventos `Sample`). Suena la canción, pero no los sonidos extra.
- La capa Fail y los triggers `Passing` / `Failing`: la reproducción cuenta siempre como que vas aprobando.
- `UseSkinSprites` (sprites tomados del skin del jugador).

Probado en Brave 159 y Firefox 162 en Linux. Reproducir necesita WebGL 2; exportar necesita WebCodecs (navegadores basados en Chromium desde la versión 94, como Chrome, Edge, Brave y Opera, o Firefox 130+). Safari no está probado.

## Idiomas

La interfaz sigue el idioma de tu navegador, y el menú **Idioma** de la pantalla inicial lo cambia.

| Idioma | Archivo | Estado |
|---|---|---|
| English | `locales/en.js` | Referencia |
| 日本語 | `locales/ja.js` | Borrador: falta la revisión de un hablante nativo |
| 简体中文 | `locales/zh.js` | Borrador: falta la revisión de un hablante nativo |
| 한국어 | `locales/ko.js` | Borrador: falta la revisión de un hablante nativo |
| Español | `locales/es.js` | Completo |

**Para añadir o corregir un idioma:** copia `locales/en.js` a `locales/<código>.js`, traduce los valores (conserva cada `{marcador}`) y añade una línea `<script src="locales/<código>.js">` en el `<head>` de `index.html`. Las claves que falten se muestran en inglés. Los pull requests son bienvenidos, sobre todo las revisiones de los borradores en japonés, chino y coreano.

## Cómo funciona

Todo es HTML y JavaScript, sin paso de compilación:

- **`index.html`** contiene la aplicación entera: un lector de ZIP pequeño, el parser de `.osu` / `.osb`, un renderizador WebGL 2 que dibuja miles de sprites por fotograma, el reloj que mantiene la imagen sincronizada con el audio (la canción se decodifica entera con Web Audio, así que saltar por la línea de tiempo sigue siendo exacto), y el exportador.
- **`locales/`** tiene un archivo por idioma de la interfaz.
- **`vendor/`** tiene [Mediabunny](https://github.com/Vanilagy/mediabunny), que escribe los archivos MP4 y WebM, y su codificador AAC. Ver [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

La imagen depende solo del tiempo, así que el reproductor y el exportador dibujan con el mismo código. Al reproducir, el reloj sigue al audio. Al exportar, avanza exactamente un fotograma cada vez y espera a cualquier imagen que aún no haya cargado. La API WebCodecs del navegador codifica cada fotograma, con la tarjeta gráfica cuando puede.

## Apoyar el proyecto

Storyreel es gratis. Si te resulta útil, puedes invitarme un café en **[Ko-fi](https://ko-fi.com/shirtep)**. Reportar fallos, compartir mapas que no se vean bien y revisar traducciones ayuda igual.

## Licencia

[MIT](LICENSE) © Shirtep. Los archivos de terceros conservan sus propias licencias: ver [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
