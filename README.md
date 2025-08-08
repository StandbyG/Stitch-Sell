# Tienda de Ropa - Aplicación de Punto de Venta (POS)

Una aplicación web de punto de venta (POS) para una tienda de ropa. Permite gestionar ventas, inventario y generar reportes para un mejor control del negocio.

## 🚀 Características

- **Punto de Venta:** Interfaz intuitiva para registrar transacciones de venta de productos.
- **Gestión de Productos:** Agrega, visualiza y gestiona el inventario de la tienda.
- **Reportes de Ventas:** Genera reportes diarios y mensuales con resúmenes detallados.
- **Tecnologías Modernas:** Desarrollada con un stack de tecnologías robusto y eficiente.

---

## ⚙️ Tecnologías Usadas

### Frontend

- **React:** Biblioteca principal para la interfaz de usuario.
- **Vite:** Herramienta de construcción para un desarrollo rápido y optimizado.
- **Tailwind CSS:** Framework CSS para un diseño moderno y altamente personalizable.
- **Axios:** Cliente HTTP para la comunicación con el backend.
- **React Router:** Para manejar la navegación entre las diferentes vistas de la aplicación.

### Backend

- **Node.js:** Entorno de ejecución del servidor.
- **Express:** Framework para construir la API REST.
- **Sequelize:** ORM (Object-Relational Mapper) para manejar la base de datos.
- **SQLite:** Base de datos ligera y eficiente utilizada en el proyecto.

---

## 🏁 Cómo Empezar

Sigue estos pasos para configurar y ejecutar la aplicación en tu entorno local.

### Prerrequisitos

Asegúrate de tener instalado:

- [Node.js](https://nodejs.org/es/) (versión 14 o superior)
- [npm](https://www.npmjs.com/) (viene incluido con Node.js)

### Instalación

1.  **Clona el repositorio:**

    ```bash
    git clone [https://github.com/tu-usuario/nombre-de-tu-repo.git](https://github.com/tu-usuario/nombre-de-tu-repo.git)
    cd nombre-de-tu-repo
    ```

2.  **Configura el backend:**

    ```bash
    cd backend
    npm install
    # Si usas Sequelize CLI, ejecuta las migraciones
    npx sequelize-cli db:migrate
    ```

3.  **Configura el frontend:**
    ```bash
    cd ../frontend
    npm install
    ```

### Ejecutar la Aplicación

1.  **Inicia el backend:**
    En la carpeta `backend`, ejecuta:

    ```bash
    npm start
    ```

    El servidor de la API se ejecutará en `http://localhost:5000`.

2.  **Inicia el frontend:**
    En una nueva terminal, ve a la carpeta `frontend` y ejecuta:
    ```bash
    npm run dev
    ```
    La aplicación se abrirá en tu navegador en `http://localhost:5173`.

---

## 📸 Capturas de Pantalla

Puedes agregar imágenes aquí para mostrar cómo se ve la aplicación.

![Punto de Venta](/ruta/a/tu-imagen-sales.png)
![Reportes de Ventas](/ruta/a/tu-imagen-reports.png)

---

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si encuentras un error o quieres añadir una nueva funcionalidad, por favor, abre un "pull request".
