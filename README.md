# API REST --- Gestión de Obras de una Constructora

Trabajo Práctico Integrador --- UTN

API REST para gestionar obras de una constructora, con autenticación de
usuarios, autorización por propietario y validación de datos.

## Tecnologías

-   **Node.js y Express** --- servidor HTTP y rutas de la API.
-   **MongoDB y Mongoose** --- persistencia y modelado de datos.
-   **JSON Web Tokens (JWT)** --- autenticación y acceso a rutas
    protegidas.
-   **bcryptjs** --- hashing de contraseñas.
-   **Zod** --- validación de datos de entrada.
-   **dotenv** --- configuración mediante variables de entorno.

## Estructura del proyecto

``` text
src/
├── config/        # Configuración y conexión a MongoDB
├── controllers/   # Controladores y lógica de la aplicación
├── middlewares/   # Autenticación y validación
├── models/        # Modelos de Mongoose
├── routes/        # Rutas de la API
├── utils/         # Utilidades y respuestas comunes
├── validators/    # Esquemas de validación con Zod
└── index.js       # Punto de entrada
```


## Funcionalidades

-   Registro e inicio de sesión de usuarios.
-   Contraseñas almacenadas mediante hashing.
-   Rutas de obras protegidas con JWT.
-   Aislamiento de obras por usuario: las consultas y operaciones sobre
    obras deben limitarse al usuario autenticado.
-   Validación de los datos de entrada con Zod.
-   Respuestas JSON con una estructura consistente.
-   Seguimiento del avance de las obras, con porcentaje entre 0 y 100.
-   Finalización automática de una obra al alcanzar el 100% de avance,
    según las reglas de negocio implementadas.

## Requisitos

-   Node.js y npm.
-   Una instancia de MongoDB local o una URI de MongoDB accesible.

## Instalación y ejecución

1.  Cloná el repositorio:

    ``` bash
    git clone https://github.com/jaimvizalla/tpFinalUtnConstructora.git
    cd tpFinalUtnConstructora
    ```

2.  Instalá las dependencias:

    ``` bash
    npm install
    ```

3.  Creá un archivo `.env` en la raíz del proyecto. Podés tomar como
    referencia `.env.example` si está incluido:

    ``` env
    PORT=3111111
    MONGO_URI=mongodb://127.0.0.1:27017/empresaficticia
    JWT_SECRET=reemplazar_por_una_clave_secreta_propia
    ```

    No subas el archivo `.env` ni secretos reales al repositorio.

4.  Iniciá el servidor en modo desarrollo:

    ``` bash
    npm run dev
    ```

    Si el script está configurado y el servidor inicia correctamente,
    estará disponible en `http://localhost:3000`.

## Endpoints

### Autenticación

  -----------------------------------------------------------------------
  Método                  Ruta                    Descripción
  ----------------------- ----------------------- -----------------------
  `POST`                  `/users/register`       Registra un usuario.

  `POST`                  `/users/login`          Inicia sesión y
                                                  devuelve el token de
                                                  autenticación.
  -----------------------------------------------------------------------

### Obras

Estas rutas requieren el encabezado `Authorization: Bearer <token>`.

  Método     Ruta                  Descripción
  ---------- --------------------- --------------------------------------------
  `GET`      `/obras`              Lista las obras del usuario autenticado.
  `POST`     `/obras`              Crea una obra.
  `PATCH`    `/obras/:id`          Actualiza los datos generales de una obra.
  `PATCH`    `/obras/:id/avance`   Actualiza el avance de una obra.
  `DELETE`   `/obras/:id`          Elimina una obra.

### Datos esperados

-   Registro: `name`, `email`, `password`.
-   Creación de obra: `nombre`, `ubicacion`, `presupuesto`.
-   Actualización de avance: `avance`.

Los campos y las reglas exactas dependen de los esquemas de validación y
controladores del proyecto. Consultá el código para confirmar tipos,
obligatoriedad y formato.

## Seguridad y configuración

-   Configurá `JWT_SECRET` con un valor robusto y mantenelo fuera del
    control de versiones.
-   No incluyas credenciales ni datos sensibles en el repositorio.
-   Las rutas protegidas deben verificar el token y restringir cada
    operación al propietario de la obra.
-   Validá los datos recibidos antes de ejecutar la lógica de negocio.

## Autor

Jaim Vizalla --- Trabajo Práctico Final, UTN(Diplomado).
