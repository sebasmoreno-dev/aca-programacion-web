# VerdeMente Market

Proyecto de Aula Entrega Final (ACA) para la asignatura Programacion Web.

## Descripcion

VerdeMente Market es una pagina web para una idea de negocio enfocada en la venta de productos ecologicos, saludables y reutilizables. El sitio presenta informacion empresarial, servicios, catalogo, objetivos del proyecto y un formulario de contacto funcional.

## Objetivo general

Disenar y desarrollar una pagina web informativa y comercial para la idea de negocio VerdeMente Market, utilizando HTML, CSS y JavaScript con una estructura modular, responsive y organizada.

## Objetivos especificos

- Crear minimo cinco vistas HTML navegables.
- Separar la estructura, los estilos y la logica en archivos independientes.
- Aplicar estilos responsive para computador, tableta y celular.
- Implementar componentes reutilizables para encabezado y pie de pagina.
- Agregar interaccion con JavaScript mediante menu movil, filtros de productos y validacion de formulario.

## Vistas del proyecto

- `source/pages/index.html`: pagina de inicio e idea de negocio.
- `source/pages/servicios.html`: servicios ofrecidos.
- `source/pages/productos.html`: catalogo con filtros por categoria.
- `source/pages/nosotros.html`: informacion empresarial y objetivos.
- `source/pages/contacto.html`: formulario de contacto con validacion.

## Estructura de carpetas

```text
aca-programacion-web/
|-- dev-server.js
|-- index.html
|-- README.md
`-- source/
    |-- pages/
    |   |-- contacto.html
    |   |-- index.html
    |   |-- nosotros.html
    |   |-- productos.html
    |   `-- servicios.html
    |-- scripts/
    |   |-- main.js
    |   |-- components/
    |   |   |-- footer.js
    |   |   `-- header.js
    |   `-- helpers/
    |       |-- contactForm.js
    |       |-- menu.js
    |       `-- productFilter.js
    `-- styles/
        |-- base.css
        |-- components.css
        |-- layout.css
        `-- main.css
```

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript modular
- Imagenes externas de Unsplash
- Node.js para servidor local de desarrollo

## Como ejecutar el proyecto

Por usar modulos de JavaScript, se recomienda abrir el sitio con un servidor local.

```bash
node dev-server.js
```

Luego abre en el navegador la URL que aparezca en consola. Normalmente sera:

```text
http://localhost:5500
```

Si el puerto `5500` esta ocupado, el servidor buscara otro puerto disponible y mostrara la nueva URL.

## Funcionalidades

- Navegacion entre cinco archivos HTML.
- Encabezado y pie de pagina generados como componentes JavaScript.
- Menu responsive para pantallas pequenas.
- Filtro dinamico de productos por categoria.
- Formulario con validacion de nombre, correo, servicio y mensaje.
- Almacenamiento local de la ultima solicitud enviada.

## Guia para el video obligatorio

El video debe durar maximo 4 minutos. Se recomienda mostrar:

1. Estructura de carpetas del proyecto.
2. Archivos HTML, CSS y JavaScript separados.
3. Navegacion entre las cinco vistas.
4. Filtro de productos funcionando.
5. Menu responsive o reduccion de pantalla.
6. Validacion del formulario de contacto.

## Guia para el documento APA

El documento solicitado por el docente puede incluir:

- Portada con nombres de integrantes y numero de ficha.
- Tabla de contenido.
- Objetivo general.
- Objetivos especificos.
- Breve resumen del proyecto.
- Descripcion de la actividad realizada.
- Evidencia de las cinco vistas HTML.
- Pantallazos del codigo.
- Enlace o referencia al video explicativo.
- Conclusiones.
- Referencias bibliograficas.

## Referencias

- MDN Web Docs. HTML, CSS y JavaScript.
- Unsplash. Banco de imagenes usado para recursos visuales del prototipo.
