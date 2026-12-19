# LearnKids – API del módulo de vocales

## 1. Descripción del proyecto

LearnKids es un proyecto de software educativo dirigido a niños de 3 a 7 años. Su objetivo es apoyar el aprendizaje mediante actividades interactivas y recursos didácticos.

Esta API corresponde al módulo de vocales y permite consultar información de las vocales A, E, I, O y U.

## 2. Tecnologías utilizadas

- Node.js: entorno de ejecución de JavaScript.
- Express: framework para desarrollar servicios web.
- JavaScript: lenguaje de programación.
- Git y GitHub: herramientas para el control de versiones y almacenamiento del proyecto.

## 3. Instalación y ejecución

Para ejecutar el proyecto localmente:

1. Clonar el repositorio de GitHub.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Abrir la terminal y ejecutar:

```bash
npm install
```

4. Iniciar el servidor:

```bash
node server.js
```

5. Abrir el navegador e ingresar a:

`http://localhost:3000`

## 4. Servicios web desarrollados

### Servicio 1. Página principal

- **Método HTTP:** GET
- **Ruta:** `/`
- **Descripción:** Muestra un mensaje de bienvenida e informa el estado de funcionamiento de la API.
- **Respuesta esperada:** Mensaje de bienvenida, descripción y estado del servicio.
- **Código HTTP:** 200 OK.

### Servicio 2. Consultar todas las vocales

- **Método HTTP:** GET
- **Ruta:** `/api/vocales`
- **Descripción:** Permite consultar la información de las cinco vocales.
- **Parámetros:** No requiere parámetros.
- **Respuesta esperada:** Lista de vocales con su identificador, letra, palabra de ejemplo y descripción.
- **Código HTTP:** 200 OK.

### Servicio 3. Consultar una vocal por ID

- **Método HTTP:** GET
- **Ruta:** `/api/vocales/:id`
- **Descripción:** Permite consultar una vocal específica mediante su identificador.
- **Parámetro:** `id`, identificador numérico de la vocal.
- **Respuesta esperada:** Información de la vocal solicitada.
- **Código HTTP:** 200 OK si existe; 404 Not Found si no se encuentra.

## 5. Ejemplos de consulta

| Método | URL |
|---|---|
| GET | `http://localhost:3000/` |
| GET | `http://localhost:3000/api/vocales` |
| GET | `http://localhost:3000/api/vocales/1` |

## 6. Estructura del proyecto

```text
LearnKids/
│
├── controllers/
│   └── vocalesController.js
│
├── data/
│   └── vocales.js
│
├── routes/
│   └── vocalesRoutes.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 7. Control de versiones

El proyecto utiliza Git para llevar el control de versiones del código fuente y GitHub como repositorio remoto.

Repositorio: https://github.com/darlyhidalgo/LearnKids

## 8. Conclusión

Se desarrolló una API utilizando Node.js y Express para ofrecer servicios de consulta de información del módulo de vocales de LearnKids. Se implementaron rutas para consultar todas las vocales y una vocal específica, y se realizaron pruebas para verificar las respuestas del servidor.