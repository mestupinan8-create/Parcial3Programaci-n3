# Mi App de React con APIs en vivo

## Descripción

Este proyecto es una aplicación moderna creada con React y Vite. Está diseñada para una experiencia de usuario fluida y moderna, utilizando una arquitectura basada en componentes, consumo de APIs con `async/await`, y presentando datos externos de forma clara.

## Qué incluye

- 3 componentes React independientes en `src/components`
- Consumo de al menos 2 APIs públicas usando `fetch` con `async/await`
- Diseño responsivo y enfocado en UX
- Documentación clara del código y del proyecto

## Componentes principales

- `HeroCard.jsx`: Presentación inicial con mensaje de bienvenida y navegación interna.
- `AboutReact.jsx`: Explica qué es React, cómo funciona y por qué es útil para crear interfaces modernas.
- `QuoteWidget.jsx`: Consume la API de consejos de [Advice Slip](https://api.adviceslip.com/advice) y muestra un texto inspirador actualizable.
- `DogImageWidget.jsx`: Consume la API de imágenes de perros de [Dog CEO](https://dog.ceo/dog-api/) para mostrar una mascota aleatoria.

## APIs usadas

- `https://api.adviceslip.com/advice`
- `https://dog.ceo/api/breeds/image/random`

## Cómo ejecutar el proyecto

1. Instala dependencias:

```bash
npm install
```

2. Ejecuta la aplicación en modo de desarrollo:

```bash
npm run dev
```

3. Abre la URL que indique Vite en el navegador.

## Arquitectura

El proyecto utiliza una estructura simple y escalable:

- `src/main.jsx`: punto de entrada de React.
- `src/App.jsx`: contenedor principal que importa los 3 componentes.
- `src/components/`: componentes reutilizables y enfocados en una única responsabilidad.
- `src/App.css` y `src/index.css`: estilos modernos con enfoque en accesibilidad y visualización.

## Buenas prácticas aplicadas

- Separación de responsabilidades por componente.
- Manejo de estados de carga y errores en cada widget.
- Uso de `async/await` para llamadas asíncronas a APIs.
- Estilo accesible y responsivo.
- Comentarios semánticos en la estructura del código.

## UX y diseño

El diseño está creado para:

- Priorizar la jerarquía visual.
- Mantener botones y acciones claros.
- Ofrecer retroalimentación al usuario durante la carga y cuando ocurre un error.
- Compatibilidad con dispositivos móviles.

## Sugerencias futuras

- Añadir validación de estados de red y reintentos automáticos.
- Integrar un tercer API de información en tiempo real.
- Incorporar una capa de animaciones suaves para transiciones.

---

### Notas de mantenimiento

Si deseas extender este proyecto, agrega nuevos widgets en `src/components/` y ajusta el grid en `src/App.css` para mantener consistencia.
