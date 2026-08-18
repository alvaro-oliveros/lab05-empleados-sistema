# Gestión de Empleados — Spring Boot + PostgreSQL

![Java](https://img.shields.io/badge/Java-17-orange) ![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-brightgreen) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-DB-336791) ![Axios](https://img.shields.io/badge/Axios-HTTP%20Client-5A29E4) ![Maven](https://img.shields.io/badge/Maven-Build-C71A36)

Sistema web completo con autenticación de usuarios y operaciones CRUD sobre empleados, desarrollado con arquitectura en capas usando Spring Boot, PostgreSQL y Axios.

> 🧱 Proyecto base de aprendizaje — el punto de partida antes de construir proyectos más completos como [restaurante-hub](https://github.com/alvaro-oliveros/restaurante-hub).

## 📸 Demo / Capturas

| | |
|---|---|
| ![Login](docs/screenshots/01-login.jpg) | ![Formulario](docs/screenshots/02-formulario.jpg) |
| Login | Formulario de alta de empleado |

![Listado de empleados](docs/screenshots/03-listado.jpg)

## 🛠️ Tecnologías Utilizadas

### Backend
- **Spring Boot 3.2.0**
- **Java 17**
- **PostgreSQL** (Base de datos)
- **JPA/Hibernate** (ORM)
- **Lombok** (Reducción de código boilerplate)
- **Maven** (Gestión de dependencias)

### Frontend
- **HTML5**
- **CSS3** (con diseño responsivo)
- **JavaScript (Vanilla)**
- **Axios** (Cliente HTTP)

## Características

- **Autenticación de Usuarios**: Sistema de login con validación de credenciales
- **CRUD Completo de Empleados**: Crear, Leer, Actualizar y Eliminar empleados
- **Gestión de Departamentos**: Asignación de empleados a departamentos
- **Búsqueda**: Búsqueda de empleados por nombre o apellido
- **Validaciones**: Validación de datos tanto en backend como frontend
- **Interfaz Responsiva**: Diseño adaptable a diferentes dispositivos

## Arquitectura del Proyecto

El proyecto sigue una **arquitectura en capas** (Layered Architecture):

```
Java-mvc-capas-axios/
├── src/main/java/com/example/app/
│   ├── JavaMvcCapasAxiosApplication.java  # Clase principal
│   ├── empleado/                          # Módulo de Empleados
│   │   ├── Empleado.java                  # Entidad
│   │   ├── EmpleadoDTO.java               # DTO con validaciones
│   │   ├── EmpleadoRepository.java        # Repositorio/DAO
│   │   ├── EmpleadoService.java           # Lógica de negocio
│   │   └── EmpleadoController.java        # Controlador REST
│   ├── departamento/                      # Módulo de Departamentos
│   │   ├── Departamento.java
│   │   ├── DepartamentoRepository.java
│   │   └── DepartamentoController.java
│   ├── usuario/                           # Módulo de Usuarios/Auth
│   │   ├── Usuario.java
│   │   ├── UsuarioRepository.java
│   │   ├── LoginDTO.java
│   │   ├── LoginResponse.java
│   │   └── LoginController.java
│   └── common/                            # Componentes compartidos
│       ├── config/
│       │   └── CorsConfig.java            # Configuración CORS
│       └── exception/
│           ├── GlobalExceptionHandler.java
│           └── ResourceNotFoundException.java
└── src/main/resources/
    └── application.properties             # Configuración

frontend/
├── login.html                             # Página de login
├── login.js                               # Lógica de autenticación
├── login-styles.css                       # Estilos del login
├── empleados.html                         # Página de gestión de empleados
├── empleados.js                           # Lógica CRUD de empleados
└── empleados-styles.css                   # Estilos de la gestión
```

## Estructura de la Base de Datos

### Tabla: empleados
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | SERIAL | Identificador único |
| nombre | VARCHAR(100) | Nombre del empleado |
| apellido | VARCHAR(100) | Apellido del empleado |
| email | VARCHAR(150) | Email (único) |
| telefono | VARCHAR(20) | Teléfono |
| fecha_contratacion | DATE | Fecha de contratación |
| salario | NUMERIC(10,2) | Salario |
| cargo | VARCHAR(100) | Cargo |
| departamento_id | INTEGER | FK a departamentos |

### Tabla: departamentos
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | SERIAL | Identificador único |
| nombre | VARCHAR(100) | Nombre del departamento |
| ubicacion | VARCHAR(100) | Ubicación |
| presupuesto | NUMERIC(12,2) | Presupuesto |

### Tabla: usuarios
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | SERIAL | Identificador único |
| nombre | VARCHAR(100) | Nombre completo |
| login | VARCHAR(20) | Usuario para login |
| clave | VARCHAR(20) | Contraseña |

## Requisitos Previos

1. **Java 17** o superior
2. **PostgreSQL** instalado y ejecutándose en puerto 5433
3. **Maven** (incluido con el wrapper del proyecto)
4. **Navegador web moderno** (Chrome, Firefox, Edge, Safari)

## Instalación y Configuración

### 1. Clonar el Repositorio

```bash
git clone https://github.com/alvaro-oliveros/gestion-empleados-spring-boot.git
cd gestion-empleados-spring-boot
```

### 2. Configurar la Base de Datos

La base de datos `lab05_db` debe estar creada y con datos. La configuración actual es:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5433/lab05_db
spring.datasource.username=postgres
spring.datasource.password=admin
```

Si tu configuración es diferente, edita el archivo:
```
Java-mvc-capas-axios/src/main/resources/application.properties
```

### 3. Compilar el Proyecto

```bash
cd Java-mvc-capas-axios
./mvnw clean package -DskipTests
```

En Windows:
```bash
mvnw.cmd clean package -DskipTests
```

### 4. Ejecutar la Aplicación

```bash
java -jar target/java-mvc-capas-axios-1.0.0.jar
```

La aplicación se ejecutará en: `http://localhost:8080`

## Uso de la Aplicación

### 1. Acceder al Login

Abre tu navegador y ve a:
```
file:///[RUTA_COMPLETA]/frontend/login.html
```

O usa un servidor web local (recomendado):
```bash
cd frontend
python3 -m http.server 3000
```

Luego accede a: `http://localhost:3000/login.html`

### 2. Credenciales de Prueba

Usa uno de estos usuarios para iniciar sesión:

- **Usuario:** jorge | **Contraseña:** 1234
- **Usuario:** max | **Contraseña:** 1234

### 3. Gestión de Empleados

Una vez autenticado, serás redirigido a la página de gestión donde podrás:

- **Ver** todos los empleados en formato de tabla
- **Crear** nuevos empleados con el formulario
- **Editar** empleados existentes (clic en "Editar")
- **Eliminar** empleados (con confirmación)
- **Buscar** empleados por nombre o apellido

## API REST Endpoints

### Autenticación

```http
POST /api/auth/login
Content-Type: application/json

{
  "login": "jorge",
  "clave": "1234"
}
```

### Empleados

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/empleados` | Obtener todos los empleados |
| GET | `/api/empleados/{id}` | Obtener un empleado por ID |
| POST | `/api/empleados` | Crear un nuevo empleado |
| PUT | `/api/empleados/{id}` | Actualizar un empleado |
| DELETE | `/api/empleados/{id}` | Eliminar un empleado |
| GET | `/api/empleados/buscar?termino={texto}` | Buscar empleados |
| GET | `/api/empleados/departamento/{id}` | Empleados por departamento |

### Departamentos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/departamentos` | Obtener todos los departamentos |
| GET | `/api/departamentos/{id}` | Obtener un departamento por ID |

## Ejemplo de Uso con cURL

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"login":"jorge","clave":"1234"}'
```

### Listar Empleados
```bash
curl http://localhost:8080/api/empleados
```

### Crear Empleado
```bash
curl -X POST http://localhost:8080/api/empleados \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan",
    "apellido": "Pérez",
    "email": "juan.perez@empresa.com",
    "telefono": "999888777",
    "fechaContratacion": "2024-01-15",
    "salario": 3500.00,
    "cargo": "Desarrollador",
    "departamentoId": 2
  }'
```

### Buscar Empleados
```bash
curl "http://localhost:8080/api/empleados/buscar?termino=ana"
```

## Validaciones Implementadas

### Backend (EmpleadoDTO)
- **Nombre**: Obligatorio, 2-100 caracteres
- **Apellido**: Obligatorio, 2-100 caracteres
- **Email**: Obligatorio, formato válido, máximo 150 caracteres
- **Teléfono**: Opcional, máximo 20 caracteres
- **Fecha de Contratación**: Obligatoria, no puede ser futura
- **Salario**: Obligatorio, mayor que 0, máximo 8 dígitos enteros y 2 decimales
- **Cargo**: Opcional, máximo 100 caracteres
- **Departamento**: Opcional, debe existir si se proporciona

### Frontend
- Validación de campos requeridos
- Validación de formato de email
- Prevención de XSS con escape de HTML
- Mensajes de error descriptivos

## Manejo de Errores

La aplicación maneja los siguientes tipos de errores:

1. **404 Not Found**: Cuando un recurso no existe
2. **400 Bad Request**: Cuando los datos de entrada no son válidos
3. **500 Internal Server Error**: Errores internos del servidor

Los errores son mostrados al usuario con mensajes descriptivos tanto en el backend como en el frontend.

## Características de Seguridad

- **CORS habilitado** para comunicación entre frontend y backend
- **Validación de datos** en ambos lados (cliente y servidor)
- **Escape de HTML** para prevenir ataques XSS
- **Restricción de SQL Injection** mediante uso de JPA/Hibernate

## Pruebas

### Probar el Backend
```bash
# Verificar que el servidor esté corriendo
curl http://localhost:8080/api/empleados

# Verificar autenticación
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"login":"jorge","clave":"1234"}'
```

### Probar el Frontend
1. Abrir `login.html` en el navegador
2. Ingresar credenciales: jorge / 1234
3. Verificar redirección a `empleados.html`
4. Probar las operaciones CRUD

## 🚧 Estado y próximos pasos

- Proyecto académico (Laboratorio 05) con fines de aprendizaje de arquitectura en capas.
- Las credenciales de prueba (jorge/1234, max/1234) y contraseñas en texto plano en la tabla `usuarios` son solo para el entorno de desarrollo del laboratorio, no para producción.
- Pendiente: hashing de contraseñas y un mecanismo de autenticación más robusto (JWT) si se quisiera llevar a producción.

## 📄 Licencia

Proyecto académico sin licencia formal. Se sugiere licencia **MIT** si se desea reutilizar el código libremente.
