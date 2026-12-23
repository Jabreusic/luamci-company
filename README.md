# Luamci Company, S.R.L. — Sitio web

Página web institucional para **Luamci Company, S.R.L.**, empresa dominicana de
construcción, remodelación, readecuación y mantenimiento de edificaciones.

Representante identificado en registros públicos: **Luis Alberto Hidalgo Abreu**.

## Qué contiene

- `index.html` — contenido principal y SEO básico.
- `styles.css` — diseño responsive.
- `config.js` — teléfono, WhatsApp, correo y dirección editables.
- `script.js` — menú móvil y formulario que prepara el mensaje para WhatsApp o correo.
- `assets/favicon.svg` — icono provisional.

No requiere compilación ni dependencias. Puede publicarse directamente con GitHub Pages
desde la rama `main` y la carpeta raíz del repositorio.

## Datos verificados en la investigación inicial

- Razón social: Luamci Company, S.R.L.
- RNC: 1-31-96588-1.
- Registro de Proveedor del Estado (RPE): 82506.
- Creada el 13 de junio de 2019.
- Proveedora del Estado desde el 19 de julio de 2019.
- Base general indicada en documentos públicos: Pedro Brand, Santo Domingo.
  No se publicó la dirección residencial exacta que aparece en contratos.
- Experiencia pública localizada:
  - Archivo General de la Nación: readecuación de oficinas, mantenimiento y reparación
    de ventanas, 2025.
  - Archivo General de la Nación: readecuación de baños y construcción de muro, 2026.
  - Ministerio de Cultura: remozamiento de las casas culturales de Jarabacoa y
    Villa González, 2026.
  - Museo de Historia Natural: adecuación y reparación del área del nuevo montacargas, 2026.

## Pendiente de confirmar por Luis / la empresa

1. Teléfono y WhatsApp oficiales.
2. Correo corporativo.
3. Logo oficial y colores de marca, si ya existen.
4. Fotografías reales de obras terminadas y autorización para publicarlas.
5. Dirección comercial que sí quieran mostrar públicamente.
6. Servicios privados que quieran destacar además de la obra institucional.
7. Redes sociales oficiales.
8. Dominio propio, por ejemplo `luamcicompany.com` o similar, sujeto a disponibilidad.

## Activar contacto

Editar `config.js`:

```js
window.LUAMCI_CONFIG = {
  phoneDisplay: "809-555-1234",
  phoneHref: "tel:+18095551234",
  whatsapp: "18095551234",
  email: "contacto@ejemplo.com",
  address: "Pedro Brand, Santo Domingo, República Dominicana"
};
```

Al completar WhatsApp o correo, el formulario de cotización enviará la solicitud
por ese canal sin cambiar el resto del sitio.

## Publicar con GitHub Pages

1. Abrir **Settings → Pages** en el repositorio.
2. En **Build and deployment**, elegir **Deploy from a branch**.
3. Seleccionar la rama `main` y la carpeta `/ (root)`.
4. Guardar y esperar a que GitHub muestre la URL pública.

## Fuentes públicas consultadas

- Compras Dominicanas / DGCP: contrato AGN-2026-00136, readecuación de baños del
  Archivo General de la Nación.
- Compras Dominicanas / DGCP: contrato AGN.JUR-008.2025, readecuación de oficinas.
- DGCP vía Criterio: contrato CULTURA-2026-00418, remozamiento de casas culturales.
- SIGEF / Ministerio de Hacienda: adecuación del área del montacargas del Museo de
  Historia Natural.
- Edesur y Autoridad Portuaria Dominicana: registros de suplidor de Luamci Company, S.R.L.
