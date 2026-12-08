# Apex Motors — Página Estática de Dealer SaaS

**Apex Motors** es una **página web estática de nivel comercial para concesionarios automotrices (*Dealer SaaS*)**, diseñada como un producto listo para presentar, personalizar y desplegar a dealers reales sin costos de servidor ni mantenimiento complejo.

**Demo en vivo:** [https://apexmotors-01.vercel.app/](https://apexmotors-01.vercel.app/)

---

## Qué promete y qué resuelve

A diferencia de una plantilla genérica, **Apex Motors** está pensada para **convertir visitas en citas y cotizaciones reales**:

- **Catálogo estático inteligente y 100% mantenible:** inventario centralizado en un único archivo (`js/inventory.js`) para actualizar unidades, precios, especificaciones y galerías sin tocar HTML ni depender de un backend.
- **Búsqueda y filtrado instantáneo en cliente:** filtros combinables por marca, carrocería (`Jeepeta`, `Sedán`, `Coupé`, `Camioneta`, `Eléctrico`), combustible, año mínimo, presupuesto máximo y ordenamiento dinámico.
- **Ficha de vehículo dedicada (`vehiculo.html?id=...`):** galería multi-ángulo coherente por unidad (exterior e interior del mismo vehículo), especificaciones clave, equipamiento y unidades relacionadas.
- **Calculadora interactiva de financiamiento (`RD$` / `US$`):** estimación en vivo según porcentaje de inicial (`20%`–`50%`) y plazo (`36`–`72` meses), conectada a un enlace directo de WhatsApp que prellena modelo, inicial y cuota.
- **Conversión directa por WhatsApp y Test Drive:** enlaces `wa.me` contextualizados por unidad + formulario de cita en showroom y favoritos persistentes por usuario en `localStorage`.
- **Dirección de arte editorial + fondo WebGL1 `Silk Milk`:** estética alabastro/obsidiana (`Instrument Sans` + `Inter`), fondo shader WebGL1 sin dependencias externas y diseño completamente responsive (`360px` a `1440px`).

---

## Tecnologías utilizadas

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript_ES_Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=141414" alt="JavaScript ES Modules" />
  <img src="https://img.shields.io/badge/WebGL1_GLSL-990000?style=for-the-badge&logo=webgl&logoColor=white" alt="WebGL1 GLSL" />
  <img src="https://img.shields.io/badge/Vercel-141414?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</p>

- **HTML5 semántico:** estructura limpia y optimizada para SEO (`index.html` + `vehiculo.html`).
- **CSS3 modular:** sistema de tokens (`css/styles.css`), Grid/Flexbox responsive sin frameworks pesados.
- **JavaScript Vanilla (ES Modules):** cero dependencias externas, filtros reactivos, favoritos en `localStorage` y calculadora financiera.
- **WebGL1 / GLSL (`js/silk-background.js`):** shader nativo *Silk Milk* con soporte para `prefers-reduced-motion` y pausa automática en pestañas inactivas.
- **Vercel:** despliegue estático global con carga instantánea y costo cero de servidor.

---

## Estructura del proyecto

```text
apex-motors/
├── index.html              # Landing principal (Hero, Buscador, Catálogo, Spotlight, Showroom, Test Drive, Footer)
├── vehiculo.html           # Ficha completa por vehículo (?id=...) + Calculadora RD$/US$
├── favicon.svg             # Monograma vectorial Apex Motors
├── css/
│   └── styles.css          # Sistema de diseño y responsive (360px – 1440px)
├── js/
│   ├── inventory.js        # Fuente única de datos del dealer, cálculo financiero y favoritos
│   ├── app.js              # Motor de filtros, marcas, favoritos y formulario Test Drive
│   ├── vehicle-detail.js   # Renderizado de ficha técnica, galería y calculadora en vivo
│   └── silk-background.js  # Fondo WebGL1 Silk Milk (cero dependencias)
└── assets/
    └── vehicles/           # Fotografía del showroom y galerías multi-ángulo por modelo
```

---

## Ejecución local

Al ser un proyecto 100% estático basado en ES Modules, solo necesita un servidor HTTP local:

```bash
git clone https://github.com/nuveneqra007-rgb/apex-motors.git
cd apex-motors
python3 -m http.server 3000
```

Abre `http://localhost:3000` en tu navegador.

---

## Arquitectura Dealer SaaS (Versión Estática vs. Dinámica)

Este repositorio corresponde a la **versión estática (Plan Base / Storefront Rápido)** de la solución para concesionarios, orientada a máxima velocidad y despliegue inmediato. Se complementa con **Eco Motors** (versión dinámica Full-Stack con gestión en base de datos y panel administrativo).
