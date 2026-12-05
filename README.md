# Invitación Digital de XV Años · Paulina («Pau»)

Landing page one-page con estilo **Noche Real en el Jardín de Cristal** (fusión de noche real encantada azul medianoche con paleta de cristal perla, lavanda y plata lunar).

## Cómo verla ahora mismo
Solo haz doble clic en `index.html` desde tu explorador de archivos, o ábrela con cualquier servidor local (Live Server, `python -m http.server`, Netlify Drop, Vercel o GitHub Pages).

## Cómo personalizarla en minutos
Todo el contenido de la invitación está centralizado en **`js/config.js`**:
- **Nombre, apodo y monograma:** sección `quinceanera`.
- **Fecha y hora de la cuenta regresiva:** sección `evento.fechaISO` (formato `YYYY-MM-DDTHH:MM:SS-06:00`).
- **Historia, papás y padrinos:** sección `historia`.
- **Itinerario de la noche:** sección `itinerario.momentos`.
- **Iglesia, salón y enlaces de Google Maps:** sección `ubicaciones.lugares`.
- **Código de vestimenta y paleta:** sección `vestimenta`.
- **Mesa de regalos y CLABE bancaria:** sección `regalos`.
- **WhatsApp de confirmación RSVP:** cambia `rsvp.whatsappNumero` por tu número en formato internacional sin signos (ej. `5215512345678`).

## Cómo cambiar fotos o agregar tu propia canción MP3
- **Fotos:** reemplaza los archivos dentro de `assets/images/` manteniendo el mismo nombre, o actualiza las rutas en `js/config.js`.
- **Música:** por defecto suena una caja de música celestial generada automáticamente con Web Audio API. Si quieres tu propia canción, guarda tu archivo en `assets/audio/vals-encantado.mp3` y cambia `musica.usarAudioPersonalizado` a `true` en `js/config.js`.

## Cómo publicarla gratis para compartir por WhatsApp
Puedes subir la carpeta completa `INVITACION` arrastrándola directamente a **Netlify Drop** (`app.netlify.com/drop`), **Vercel** o **GitHub Pages** — no requiere compilación ni dependencias.
