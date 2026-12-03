₿ CryptoPrice – Consulta de Criptomonedas

Aplicación web desarrollada con React y TypeScript que permite consultar los precios actuales de Bitcoin, Ethereum y Solana en dólares estadounidenses (USD), utilizando la API de CoinGecko.

El proyecto incorpora búsqueda, filtros, gestión de criptomonedas favoritas y visualización de información individual, siguiendo una arquitectura basada en componentes reutilizables y gestión de estado global.

--- Tecnologías utilizadas
Tecnología	Descripción
React 19	Biblioteca para construir interfaces de usuario.
TypeScript 6	Tipado estático y seguridad de tipos.
Vite 8	Entorno de desarrollo y compilación.
React Router 7	Navegación entre páginas.
Zustand 5	Gestión del estado global.
Zod 4	Validación de datos y formularios.
CoinGecko API	Obtención de precios de criptomonedas.
Vitest 5	Pruebas automatizadas.
React Testing Library	Pruebas de componentes React.
JSDOM	Entorno de pruebas DOM.
ESLint	Análisis estático y calidad del código.

-- Funcionalidades principales


-- Consulta de criptomonedas
Consulta de precios actuales de Bitcoin (BTC), Ethereum (ETH) y Solana (SOL).
Obtención de precios en dólares estadounidenses (USD).
Integración con CoinGecko API.
Transformación de las respuestas de la API mediante un adaptador de datos.
Formateo de precios para facilitar su lectura.


-- Búsqueda y filtros
Búsqueda de criptomonedas por nombre o símbolo.
Filtro por criptomoneda específica.
Opción para mostrar todas las criptomonedas disponibles.
Validación de formularios mediante Zod.
Mensajes de validación para los campos correspondientes.


-- Gestión de favoritos
Marcar criptomonedas como favoritas.
Quitar criptomonedas de favoritos.
Gestión del estado global mediante Zustand.
Visualización de la cantidad de criptomonedas favoritas.


-- Detalle de criptomonedas
Consulta individual de cada criptomoneda.
Visualización del nombre y símbolo.
Identificación de la criptomoneda.
Presentación del precio actual en USD.
Validación de identificadores de criptomonedas.
Navegación entre la página principal y la página de detalles.


-- Gestión de solicitudes
Estados de carga, éxito, error y resultados vacíos.
Manejo de errores HTTP.
Posibilidad de reintentar consultas.
Cancelación de solicitudes mediante AbortController.
Control de respuestas asíncronas para evitar actualizaciones innecesarias.


-- Integración con CoinGecko API

La aplicación utiliza el endpoint:

text
https://api.coingecko.com/api/v3/simple/price


Los parámetros utilizados son:

ids: identificadores de las criptomonedas.
vs_currencies: moneda de referencia (usd).

Ejemplo de consulta:

text
https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd


La respuesta obtenida se transforma mediante una función adaptadora para convertir los datos de CoinGecko en objetos compatibles con la estructura interna de la aplicación.

La aplicación también contempla respuestas HTTP no exitosas y solicitudes canceladas.

Documentación oficial: https://docs.coingecko.com/reference/simple-price

📁 Estructura del proyecto
text
cripto-web/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── SearchControls.tsx
│   │   ├── StatusMessage.tsx
│   │   └── CryptoList.tsx
│   │
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── HomePage.test.tsx
│   │   ├── DetailPage.tsx
│   │   └── DetailPage.test.tsx
│   │
│   ├── services/
│   │   ├── cryptoService.ts
│   │   └── cryptoService.test.ts
│   │
│   ├── schemas/
│   │   └── searchSchema.ts
│   │
│   ├── store/
│   │   └── useFavoritesStore.ts
│   │
│   ├── types/
│   │   └── crypto.ts
│   │
│   └── test/
│       └── setup.ts
│
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── eslint.config.js
└── .gitignore



-- Requisitos previos

Para instalar y ejecutar el proyecto necesitas:

Node.js.
npm.
Git.
--
 Instalación

Clona el repositorio:

bash
git clone https://github.com/TU-USUARIO/cripto-web.git


Ingresa al directorio:

bash
cd cripto-web


Instala las dependencias:

bash
npm install

-- Ejecución en desarrollo

Inicia el servidor de desarrollo:

bash
npm run dev


Vite proporcionará una dirección local para acceder a la aplicación desde el navegador.

-- Pruebas automatizadas

El proyecto utiliza Vitest y React Testing Library para verificar el funcionamiento de los servicios y componentes.

Ejecutar las pruebas:

bash
npm run test:run

Cobertura funcional de las pruebas

Actualmente existen 5 pruebas automatizadas distribuidas en 3 archivos:

Archivo	Pruebas
cryptoService.test.ts	2
HomePage.test.tsx	2
DetailPage.test.tsx	1
Total	5

Las pruebas verifican:

Transformación correcta de respuestas HTTP exitosas.
Manejo de errores HTTP.
Visualización del estado de carga.
Presentación de resultados exitosos.
Manejo de errores de conexión.
Recuperación mediante reintentos.
Marcado y eliminación de criptomonedas favoritas.


-- Análisis de calidad del código

Para ejecutar ESLint:

bash
npm run lint


El análisis permite comprobar la calidad y consistencia del código fuente.

-- Compilación para producción

Para generar la versión optimizada:

bash
npm run build


Este comando ejecuta primero la comprobación de TypeScript y posteriormente genera la compilación de producción mediante Vite.

Los archivos generados se almacenan en:

text
dist/

-- Vista previa de producción

Para comprobar la versión compilada localmente:

bash
npm run preview

-- Scripts disponibles
Comando	Descripción
npm run dev	Inicia el servidor de desarrollo.
npm run build	Comprueba TypeScript y compila para producción.
npm run preview	Ejecuta una vista previa de producción.
npm run lint	Ejecuta ESLint.
npm run test	Ejecuta Vitest en modo interactivo.
npm run test:run	Ejecuta todas las pruebas una vez.
-- Estado del proyecto

Verificaciones realizadas:

Integración con CoinGecko API.
Consulta de Bitcoin, Ethereum y Solana.
Búsqueda y filtros.
Gestión de favoritos.
Página de detalles.
Validación con Zod.
Gestión global con Zustand.
Pruebas automatizadas: 5 de 5 aprobadas.
ESLint ejecutado correctamente.
Compilación TypeScript exitosa.
Build de producción exitoso.
Vista previa de producción verificada.


-- Autor

Proyecto desarrollado como aplicación web personal utilizando tecnologías modernas del ecosistema React y TypeScript.

CryptoPrice © 2026

Aplicación de consulta de precios de criptomonedas desarrollada con React, TypeScript y CoinGecko API.