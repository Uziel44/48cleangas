# Landing CleanGas Natural

Abrir `index.html` en el navegador. No hay que instalar ni compilar nada.

## Confirmar con Claudio antes de publicar
- [ ] Textos en primera persona y los 4 pasos de "Cómo es la visita"
      (en especial "cuánto sale antes de cambiar nada").
- [ ] Zona de trabajo.
- [ ] Matrícula: el volante `img/08.jpg` dice "M.P. 1/87". Confirmar que es la suya y vigente
      antes de mostrarla.
- [ ] Teléfono: `img/08.jpg` y `img/11.jpg` muestran 3541 670268. La web usa 3541 375835.
- [ ] "Trabajos garantizados", planos y habilitaciones, y cocinas industriales (salen de sus volantes).
- [ ] Financiación con tarjeta (el volante viejo la ofrece; no está en la web).
- [ ] Que la persona de `claudio.jpg` y `obra-nivel.jpg` sea Claudio, y que quienes aparecen
      en las otras fotos estén de acuerdo.
- [ ] La explicación del antes y después del piloto (la redacté mirando la foto `07.jpg`).
- [ ] Quién es la persona de la foto principal (`hero-obra.jpg`). El texto de al lado dice
      "Soy Claudio", así que se va a entender que es él.
- [ ] Que quiera publicar agua y electricidad como servicios.
- [ ] Logo en mejor resolución, si lo tiene (el actual es chico).
- [ ] Que sigan vigentes el 4,9 / 85 opiniones y el 0800-555-6677 de Ecogas.

## Imágenes
La web usa los recortes (`hero-obra.jpg`, `claudio.jpg`, `calefon-piloto.jpg`, `obra-*.jpg`, `estufa.jpg`) y `logo.jpg`.
Los originales numerados no se usan: no hace falta subirlos al publicar.

## Videos
El carrusel usa el reproductor oficial de Instagram. Para cambiar un video, en `index.html`
reemplazar el código del reel en las dos direcciones de su `<li>` (`/reel/CODIGO/`) y el título.
Si Claudio borra un reel o pone la cuenta privada, ese cuadro deja de verse.

## Al tener dominio
- Agregar `<link rel="canonical">`, `og:url` y `og:image` (1200 x 630) con URL absoluta.
- Agregar `"url"` al JSON-LD, `robots.txt` y `sitemap.xml`.
- Poner el dominio en el botón "Sitio web" de la ficha de Google (hoy va a Facebook).
