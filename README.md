# K9 Detection Trainer 🐕

**App de tracking para entrenamiento de perros detectores.**

Registra sesiones, mide progreso, genera estadísticas y obtén planes de entrenamiento personalizados con IA.

---

## 🚀 Demo

👉 **[k9-detection-trainer.vercel.app](https://Modestogenio.github.io/k9-detection-trainer)**

## ✨ Funcionalidades

### Free (100% funcional)
- 📋 Registrar sesiones de entrenamiento
- 🐕 Perfil por cada perro (nombre, raza, nivel, especialidad)
- 📊 Estadísticas básicas: aciertos/errores, progreso semanal
- 📱 Responsive (funciona en celular durante las sesiones)
- 💾 Datos guardados en localStorage

### Premium (Sponsors)
- 🤖 Planes de entrenamiento generados por IA (OpenCode + DeepSeek V4 Flash)
- 📈 Reportes avanzados exportables a PDF
- 🔄 Sincronización entre dispositivos
- 📁 Múltiples entrenadores y perros ilimitados

## 🧠 Stack

| Tecnología | Uso |
|------------|-----|
| **HTML/CSS/JS** | App web frontend (sin dependencias) |
| **localStorage** | Almacenamiento local de datos |
| **OpenCode** | CLI para ejecutar agente de entrenamiento |
| **Ollama + DeepSeek V4 Flash** | Modelo de IA para generar planes |

## 💰 Apoyar el Proyecto

| Método | Link |
|--------|------|
| **PayPal** (donación única) | [![PayPal](https://img.shields.io/badge/Donar-PayPal-00457C?logo=paypal)](https://paypal.me/marcelocorales) |
| **GitHub Sponsors** (mensual) | [![Sponsors](https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?logo=github)](https://github.com/sponsors/Modestogenio) |

### Planes

| Plan | Precio | Beneficios |
|------|--------|------------|
| **Básico** | $3/mes | App web funcional + soporte |
| **Pro** | $10/mes | Todo básico + agente AI + reportes PDF |
| **Donación única** | Lo que quieras | Agradecimiento en README |

## 📦 Instalación Local

```bash
git clone https://github.com/Modestogenio/k9-detection-trainer.git
cd k9-detection-trainer
# Abrir index.html en tu navegador
start index.html
```

## 🤖 Agente AI para Planes de Entrenamiento

```bash
# Requiere: opencode + ollama + deepseek-v4-flash
cd agents/training-coach
opencode run training-coach --dog "Rocky" --level "intermedio" --odor "explosivos"
```

## 📝 Licencia

MIT - Ver [LICENSE](LICENSE)

---

<p align="center">
  <b>¿Te sirve esta herramienta?</b><br>
  <a href="https://paypal.me/marcelocorales">☕ Invítame un café</a> |
  <a href="https://github.com/sponsors/Modestogenio">⭐ Hazte sponsor</a>
</p>
