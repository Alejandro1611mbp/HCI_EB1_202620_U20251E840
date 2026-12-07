# Conecta Salud — Prototipo Interactivo HCI

Plataforma web interactiva diseñada bajo un enfoque de **Interacción Humano-Computador (HCI)** para el caso **Conecta Salud**, enfocada en mejorar el acceso a servicios médicos, consultas especializadas, actividades preventivas y programas de bienestar.

## Estructura del Proyecto

* **`index.html`**: Interfaz multipantalla estructurada según la sintaxis de los wireframes de diseño:
  * **Pantalla 1 (Segmento 1 — Adultos con trabajo fijo)**: Barra superior con búsqueda y acceso a *Turnos - Consultas*, controles de tamaño de texto (`A+` / `a+`), saludo inicial, cuatro módulos principales (*Servicios médicos*, *Consultas especializadas*, *Actividades preventivas* y *Programas de bienestar*), sección *Mis consultas*, panel lateral con *Novedades*, *Sedes* y *Bot de IA* para consulta de pasos y registro de cambios.
  * **Pantalla 2 (Segmento 2 — Diseño Inclusivo)**: Vista accesible con botones de gran tamaño, lectura en voz alta, alto contraste, dictado por voz y asistente guía paso a paso en lenguaje sencillo.
  * **Pantalla 3 (Segmento 3 — Profesionales de la Salud)**: Portal clínico de tres columnas con menú lateral (*Mi perfil*, *Mis consultas*, *Actualizar*, *Ajustes*, *T&C*), panel central (*Bienvenido Dr. Usuario*, pestaña *Interfaz* y acciones operativas) y panel derecho (*Accesibilidad* con *Leer en voz alta* y *Modo daltónico*, *Citas Pendientes* y *Consultas*).
  * **Análisis HCI (12 Hallazgos)**: Matriz de trazabilidad entre los 12 problemas detectados en la investigación de campo y las soluciones de diseño implementadas.
* **`styles.css`**: Sistema de diseño basado en la **regla cromática 60-30-10** (60% azul dominante para jerarquía y foco, 30% verde claro saludable para bienestar y confirmación, 10% gris neutro de acento), con soporte responsivo y modos de accesibilidad (`high-contrast` y `colorblind-mode`).
* **`app.js`**: Lógica interactiva para reserva y reprogramación en dos pasos, comparador de sedes y tarifas, gestión de consultas sin duplicados, trazabilidad de cambios con el bot y síntesis de voz mediante Web Speech API.

## Uso y Despliegue

1. Coloca `index.html`, `styles.css` y `app.js` en el mismo directorio del repositorio.
2. Abre `index.html` en cualquier navegador moderno o publica la rama/carpeta con **GitHub Pages**.
