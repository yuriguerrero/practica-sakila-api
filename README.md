# Práctica Acceso a Datos: API RESTful Sakila

Este proyecto implementa una API RESTful para gestionar la base de datos **Sakila** (Clientes y Alquileres), cumpliendo con los requisitos de la Práctica 1 - Entrega 2.

---

## 📋 Versiones y Entorno
Para el correcto funcionamiento del sistema se han utilizado las siguientes versiones:
* **Node.js:** v20.x (LTS)
* **Gestor de Base de Datos:** MariaDB 10.x (Compatible con MySQL 8.0)
* **Editor de Código:** Visual Studio Code
* **Cliente SQL:** HeidiSQL

## 📦 Dependencias Necesarias
Las librerías principales utilizadas en el proyecto son:
* **express**: Framework para levantar el servidor y gestionar rutas.
* **sequelize**: ORM para interactuar con la base de datos mediante objetos.
* **mysql2**: Conector necesario para la comunicación con MariaDB/MySQL.
* **dotenv**: Gestión de variables de entorno (seguridad).
* **cors**: (Opcional) Para permitir peticiones cruzadas.
* **nodemon** (Dev): Para el reinicio automático durante el desarrollo.

---

## ⚙️ Manual de Instalación

Sigue estos pasos para poner en marcha el proyecto en local:

### 1. Clonar el repositorio
Descarga el código en tu máquina:
```bash
git clone [https://github.com/TU_USUARIO/practica-sakila-api.git](https://github.com/TU_USUARIO/practica-sakila-api.git)
cd practica-sakila-api