# 💈 Altagama Barbershop - Sistema Web de Reservas

Aplicación web moderna, elegante y de alta conversión para reserva de citas en barbería con estilo **Dark Mode Premium**, diseñada con **React + Vite + Tailwind CSS** e integración directa con **WhatsApp (+51 913 258 486)**.

---

## ✨ Características Principales

- 🎨 **Diseño Dark Mode Luxury:** Fondo negro profundo (`#0a0a0a`), tarjetas en gris grafito (`#171717`), detalles en relieve y acentos en oro metálico (`#d4af37`).
- 👑 **Insignia Monograma AG en Relieve:** Logotipo tridimensional elegante con brillo metálico.
- ✂️ **Paso 1: Selección de Servicios:** Catálogo con precios en Soles peruanos (S/.), duración estimada, badges de recomendados y descripciones detalladas.
- 🧔 **Paso 2: Selección de Barbero:** Perfiles con fotos, especialidades, años de experiencia y opción de "Cualquier barbero disponible".
- 📅 **Paso 3: Selector de Fecha y Horario:** Carrusel interactivo de días (próximos 10 días) y bloques de horarios organizados por Mañana, Tarde y Noche.
- 👤 **Paso 4: Datos del Cliente:** Validación de nombre, número de WhatsApp (+51) y notas especiales.
- 📱 **Integración Directa con WhatsApp:** Generación automática y codificada del enlace `wa.me/51913258486?text=...` con un mensaje estructurado y profesional listo para enviar.
- 📊 **Resumen en Vivo (Live Summary):** Desglose en tiempo real de servicio, barbero, fecha, hora y precio total.
- 📍 **Secciones Complementarias:** Horarios de atención, medios de pago (Yape, Plin, Tarjeta, Efectivo), mapa/GPS, testimonios de clientes verificados y FAQs interactivas.

---

## 🚀 Despliegue Gratis en Vercel en Menos de 3 Minutos

### Opción 1: Conectando con GitHub (Recomendado)
1. Sube esta carpeta a un nuevo repositorio en tu cuenta de [GitHub](https://github.com).
2. Entra a [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de GitHub.
3. Haz clic en **"Add New..."** → **"Project"**.
4. Selecciona tu repositorio de la barbería.
5. Vercel detectará automáticamente que es un proyecto **Vite**.
6. Haz clic en el botón azul **"Deploy"**.
7. ¡Listo! En 30 segundos tendrás tu enlace público oficial (ej. `altagama-barbershop.vercel.app`).

### Opción 2: Usando Vercel CLI (Desde la terminal)
1. Instala Vercel CLI en tu terminal:
   ```bash
   npm i -g vercel
   ```
2. En la carpeta del proyecto, ejecuta:
   ```bash
   vercel
   ```
3. Sigue los 4 pasos automáticos de confirmación en pantalla y tu web estará en vivo inmediatamente.

---

## 💻 Ejecución Local en tu Computadora

1. Abre la terminal en la carpeta del proyecto:
   ```bash
   npm install
   ```
2. Inicia el servidor de desarrollo local:
   ```bash
   npm run dev
   ```
3. Abre en tu navegador la dirección indicada (usualmente `http://localhost:3000` o `http://localhost:5173`).

---

## 🛠️ Personalización Fácil

Todos los datos editables del negocio (número de WhatsApp, precios, servicios, barberos y horarios) se encuentran centralizados en un único archivo:
👉 [`src/data/barberData.js`](file:///C:/Users/lopez/Desktop/BARBERIA/src/data/barberData.js)

- **Cambiar número de WhatsApp:** Modifica `whatsappNumber: "51913258486"`.
- **Añadir o editar servicios y precios:** Modifica el arreglo `SERVICES`.
- **Editar barberos y fotos:** Modifica el arreglo `BARBERS`.
- **Añadir o cambiar horarios:** Modifica `TIME_SLOTS`.
