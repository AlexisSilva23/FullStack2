# 🍰 Mil Sabores - Proyecto Fullstack DSY1104

Este repositorio contiene el código fuente de la tienda online **"Mil Sabores"**, desarrollada como proyecto para la asignatura **DSY1104 - Desarrollo Fullstack II**.

---

## 📋 Arquitectura del Proyecto

El sistema está compuesto por:

- **Frontend:** React + Vite + Bootstrap.
- **Backend:** 5 Microservicios con Spring Boot (Java 21).
- **Base de Datos:** MySQL.
- **Despliegue:** AWS EC2 (Ubuntu) + Nginx (Proxy Inverso) + AWS RDS.

### Puertos de los Microservicios

| Microservicio | Puerto | URL Local |
| :--- | :--- | :--- |
| **Usuarios** | 8080 | `http://localhost:8080` |
| **Productos** | 8081 | `http://localhost:8081` |
| **Carrito** | 8082 | `http://localhost:8082` |
| **Pedidos** | 8083 | `http://localhost:8083` |
| **Pagos** | 8084 | `http://localhost:8084` |

---

## 🚀 Guía de Ejecución Local (Para el Profesor / Evaluador)

### Requisitos Previos

- Java JDK 21 o superior.
- Node.js 20 o superior.
- MySQL 8 o superior (local o en la nube).
- IDE recomendado: IntelliJ IDEA o VS Code.

### 1. Base de Datos

Asegúrate de tener creadas las 5 bases de datos en tu MySQL:

```sql
CREATE DATABASE usuarios_db;
CREATE DATABASE productos_db;
CREATE DATABASE carrito_db;
CREATE DATABASE pedidos_db;
CREATE DATABASE pagos_db;
```

# ☁️ Guía de Configuración para Despliegue en la Nube (AWS)

Este documento detalla los cambios necesarios en el código para que el proyecto funcione en la nube (AWS EC2 + RDS + Nginx) en lugar de un entorno local.

---

## 1. Cambios en el Backend (Spring Boot)

Cada uno de los 5 microservicios debe apuntar a la base de datos de **AWS RDS**.

### Archivo: `src/main/resources/application.properties`

**Modificar en cada microservicio (usuarios, productos, carrito, pedidos, pagos):**

```properties
# --- CONFIGURACIÓN LOCAL (Deshabilitada para la nube) ---
# spring.datasource.url=jdbc:mysql://localhost:3306/nombre_db
# spring.datasource.username=root
# spring.datasource.password=Root123

# --- CONFIGURACIÓN NUBE (AWS RDS) ---
spring.datasource.url=jdbc:mysql://mil-sabores.cvgyom48ynlw.us-east-1.rds.amazonaws.com:3306/nombre_db
spring.datasource.username=admin
spring.datasource.password=1000Sabores
