# Guía Rápida - Lab 05

## Inicio Rápido en 3 Pasos

### 1. Iniciar el Backend

```bash
cd Java-mvc-capas-axios
java -jar target/java-mvc-capas-axios-1.0.0.jar
```

Espera hasta ver: `Started JavaMvcCapasAxiosApplication`

### 2. Abrir el Frontend

**Opción A - Con Python:**
```bash
cd frontend
python3 -m http.server 3000
```
Luego abre: `http://localhost:3000/login.html`

**Opción B - Directamente:**
Abre el archivo `frontend/login.html` en tu navegador

### 3. Iniciar Sesión

- **Usuario:** jorge
- **Contraseña:** 1234

¡Listo! Ahora puedes gestionar empleados.

## Estructura del Proyecto

```
lab5_capas/
├── Java-mvc-capas-axios/          # Backend (Spring Boot)
│   ├── src/                       # Código fuente
│   ├── target/                    # Archivo JAR compilado
│   └── pom.xml                    # Dependencias Maven
├── frontend/                      # Frontend (HTML/CSS/JS)
│   ├── login.html                 # Página de login
│   ├── login.js
│   ├── login-styles.css
│   ├── empleados.html             # Página de gestión
│   ├── empleados.js
│   └── empleados-styles.css
└── README.md                      # Documentación completa
```

## Endpoints Principales

- **Login:** `POST http://localhost:8080/api/auth/login`
- **Listar Empleados:** `GET http://localhost:8080/api/empleados`
- **Crear Empleado:** `POST http://localhost:8080/api/empleados`
- **Actualizar Empleado:** `PUT http://localhost:8080/api/empleados/{id}`
- **Eliminar Empleado:** `DELETE http://localhost:8080/api/empleados/{id}`
- **Buscar:** `GET http://localhost:8080/api/empleados/buscar?termino={texto}`
- **Departamentos:** `GET http://localhost:8080/api/departamentos`

## Usuarios de Prueba

| Usuario | Contraseña | Nombre |
|---------|------------|--------|
| jorge | 1234 | Jorge Curioso |
| max | 1234 | Mac Pato |

## Funcionalidades Implementadas

- [x] Sistema de login con validación
- [x] CRUD completo de empleados
- [x] Búsqueda de empleados por nombre/apellido
- [x] Asignación a departamentos
- [x] Validaciones en backend y frontend
- [x] Diseño responsivo
- [x] Mensajes de error descriptivos
- [x] Confirmación antes de eliminar

## Arquitectura en Capas

```
┌─────────────────────────────────────┐
│         FRONTEND (HTML/JS)          │
│      login.html | empleados.html    │
└────────────────┬────────────────────┘
                 │ HTTP (Axios)
                 ▼
┌─────────────────────────────────────┐
│      CONTROLLER (REST API)          │
│  LoginController | EmpleadoController│
└────────────────┬────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│         SERVICE (Business Logic)    │
│         EmpleadoService             │
└────────────────┬────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│      REPOSITORY (Data Access)       │
│  EmpleadoRepository | UsuarioRepo   │
└────────────────┬────────────────────┘
                 │ JPA/Hibernate
                 ▼
┌─────────────────────────────────────┐
│         PostgreSQL Database         │
│  empleados | departamentos | usuarios│
└─────────────────────────────────────┘
```

## Tecnologías Clave

- **Backend:** Spring Boot 3.2.0, Java 17, PostgreSQL
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla), Axios
- **ORM:** JPA/Hibernate
- **Build:** Maven

## Troubleshooting

**Error: Puerto 8080 en uso**
```bash
# Linux/Mac: Encontrar el proceso
lsof -i :8080
kill -9 [PID]

# Windows
netstat -ano | findstr :8080
taskkill /PID [PID] /F
```

**Error: No puede conectar a la base de datos**
- Verifica que PostgreSQL esté corriendo en el puerto 5433
- Verifica credenciales: usuario=postgres, password=admin
- Verifica que exista la base de datos lab05_db

**Frontend no se conecta al backend**
- Verifica que el backend esté ejecutándose (`http://localhost:8080/api/empleados`)
- Verifica que no haya errores CORS en la consola del navegador
- Asegúrate de que el `API_BASE_URL` en los archivos JS sea correcto

---

Para más detalles, consulta el [README.md](README.md) completo.
