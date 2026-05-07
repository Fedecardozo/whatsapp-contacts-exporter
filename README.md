# 📋 WhatsApp Contacts Exporter

Extensión de Chrome que te permite exportar todos tus contactos de WhatsApp Web a **CSV** o **JSON** con un solo click, sin necesidad de escanear QR ni instalar ningún programa adicional.

---

## ✨ ¿Qué hace?

- Extrae todos los contactos que tenés agendados en WhatsApp
- Exporta nombre y número de teléfono
- Soporta exportación en formato **CSV** (para abrir en Excel) y **JSON** (para usar en código)
- Funciona con **WhatsApp Web** y **WhatsApp Business Web**
- No envía ningún dato a servidores externos — todo se procesa localmente en tu navegador

---

## 🚀 Instalación

Como la extensión no está publicada en la Chrome Web Store, se instala en modo desarrollador:

1. Descargá o cloná este repositorio

   ```bash
   git clone https://github.com/tu-usuario/whatsapp-contacts-exporter.git
   ```

2. Abrí Chrome y andá a `chrome://extensions`

3. Activá el **Modo desarrollador** (switch arriba a la derecha)

4. Hacé click en **"Cargar descomprimida"**

5. Seleccioná la carpeta del repositorio

6. Listo ✅ — el ícono aparece en la barra del navegador

---

## 📖 Cómo usarla

1. Abrí [WhatsApp Web](https://web.whatsapp.com) y esperá a que cargue
2. Hacé click en el ícono de la extensión en la barra de Chrome
3. Elegí el formato que querés:
   - **Exportar CSV** → se descarga un archivo `.csv` para abrir en Excel
   - **Exportar JSON** → se descarga un archivo `.json` para usar en código
4. El archivo se guarda automáticamente en tu carpeta de descargas

---

## 📁 Estructura del proyecto

```
whatsapp-contacts-exporter/
├── manifest.json       # Configuración de la extensión
├── popup.html          # Interfaz del popup
├── popup.js            # Lógica de extracción y exportación
└── README.md           # Este archivo
```

---

## 🔒 Privacidad y seguridad

- La extensión **no accede a tus mensajes**, solo a la lista de contactos
- **No envía ningún dato** a servidores externos
- Todo el procesamiento ocurre localmente en tu navegador
- Solo se activa cuando estás en `web.whatsapp.com`

---

## ⚠️ Disclaimer

Esta extensión accede a datos almacenados localmente en tu navegador por WhatsApp Web. Su uso es exclusivamente personal. No está afiliada ni respaldada por WhatsApp o Meta.

---

## 🛠️ Tecnologías usadas

- JavaScript vanilla
- Chrome Extensions API (Manifest V3)
- IndexedDB (base de datos local del navegador)

---

## 📄 Licencia

MIT — libre para usar, modificar y compartir.
