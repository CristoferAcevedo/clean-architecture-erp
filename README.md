# 🧾 Clean Architecture ERP

ERP modular desarrollado con **Node.js**, **PostgreSQL** y **Clean Architecture**, enfocado en la gestión empresarial (facturación, inventario y usuarios).

---

## 🚀 Características

- Arquitectura limpia (Clean Architecture)
- Separación de responsabilidades
- API REST escalable
- Gestión de:
  - Usuarios
  - Productos
  - Facturación
- Base para integración con facturación electrónica

---

## 🧱 Arquitectura

El proyecto sigue Clean Architecture:

### Capas:

- **Domain** → Reglas de negocio
- **Application** → Casos de uso
- **Infrastructure** → Base de datos y servicios externos
- **Presentation** → Controllers y rutas

---

## 📁 Estructura del proyecto

```bash
clean-architecture-erp/
│
├── src/
│   ├── domain/
│   │   ├── entities/
│   │   └── repositories/
│   │
│   ├── application/
│   │   └── use-cases/
│   │       ├── usuario/
│   │       ├── producto/
│   │       └── factura/
│   │
│   ├── infrastructure/
│   │   ├── database/
│   │   ├── repositories/
│   │   └── services/
│   │
│   ├── presentation/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── server.ts
│   │
│   ├── middlewares/
│   ├── config/
│   └── app.ts
│
├── tests/
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Instalación

```bash
git clone https://github.com/CristoferAcevedo/clean-architecture-erp.git
cd clean-architecture-erp
npm install
npm run dev
```
