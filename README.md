# Testing Accessibility

Proyecto base para trabajar accesibilidad y testing en aplicaciones React usando Vite.

## Descripción

Este repositorio contiene una plantilla mínima para desarrollar aplicaciones React con Vite, integrando reglas básicas de ESLint y pruebas de accesibilidad con Playwright y Vitest. Ideal para prácticas de accesibilidad web y testing automatizado.

## Requisitos previos

- Node.js (versión recomendada: 18+)
- pnpm (o npm/yarn)

## Instalación

Clona el repositorio y ejecuta:

```sh
pnpm install
```

## Uso

### Desarrollo

Inicia el servidor de desarrollo:

```sh
pnpm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

### Scripts disponibles

- `pnpm run dev`: Servidor de desarrollo con recarga en caliente.
- `pnpm run build`: Genera la build de producción.
- `pnpm run preview`: Previsualiza la build de producción.
- `pnpm run lint`: Ejecuta ESLint para comprobar el código.
- `pnpm run test`: Ejecuta los tests unitarios con Vitest.
- `pnpm run test:e2e`: Ejecuta los tests end-to-end con Playwright.

## Testing

- Los tests unitarios y de integración están en la carpeta `test/`.
- Los tests de accesibilidad con Playwright están en `test/playwright/`.
- Los componentes principales están en `src/components/`.

## Estructura del proyecto

```
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── components/
│       ├── Accordion/
│       │   ├── Accordion.jsx
│       │   └── Accordion.css
│       └── Navbar/
│           └── Navbar.jsx
├── test/
│   ├── playwright/
│   │   └── components/
│   │       └── Accordion.test.jsx
│   └── screenread/
│       └── virtual/
│           └── components/
│               └── Accordion.test.jsx
├── package.json
├── vite.config.js
└── README.md
```

## Recursos útiles

- [Vite](https://vitejs.dev/)
- [React](https://react.dev/)
- [Vitest](https://vitest.dev/)
- [Playwright](https://playwright.dev/)
- [ESLint](https://eslint.org/)
