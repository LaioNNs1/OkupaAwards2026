# 🏆 Okupa Awards 2026 - Web App de Votación

Aplicación web interactiva, moderna y responsive diseñada para la gala de premiación de fin de año del grupo de amigos **"Okupa Awards 2026"** (tradición ininterrumpida desde 2023).

---

## ✨ Características Principales

1. **Estética de Alfombra Roja y Gala:**
   - Modo oscuro premium (tonos obsidiana y champán/oro metálico).
   - Tipografía distinguida (*Cinzel* y *Plus Jakarta Sans*).
   - Efectos visuales de resplandor (*gold glow*), tarjetas glassmorphism y selección táctil interactiva.
   - Lluvia festiva de confeti y fuegos artificiales al emitir el voto (`canvas-confetti`).

2. **Header Conmemorativo con Cuenta Regresiva:**
   - Título oficial y subtítulo de tradición: *"Edición 2026 • Desde 2023 celebrando lo mejor y peor del año"*.
   - Reloj de cuenta regresiva en vivo hasta el cierre de las urnas (Días, Horas, Minutos, Segundos).

3. **Identificación de Usuario:**
   - Selector desplegable con la lista de amigos del grupo.
   - Opción para ingresar un apodo o nombre personalizado si no figura en la lista.

4. **Sistema de Votación por Tarjetas:**
   - Tarjetas de nominados con foto/avatar en alta definición, nombre y descripción de la anécdota.
   - Selección clara con reborde dorado radiante y tilde de confirmación.
   - Barra de progreso en vivo indicando el porcentaje de categorías votadas.
   - Validación completa antes de habilitar el botón *"Enviar mis Votos"*.

5. **Control de Voto Único (`localStorage`):**
   - Una vez enviado el voto, se almacena una bandera en el navegador.
   - Si la persona recarga o vuelve a ingresar desde el mismo dispositivo, el formulario se oculta automáticamente y se le muestra una pantalla de confirmación:
     > *"¡Ya registrados tus votos para los Okupa Awards 2026! Gracias por participar."*
   - Incluye el desglose con los nominados que eligió.
   - Botón directo para compartir en WhatsApp y avisarle al grupo que ya votó.
   - Botón discreto de *"Modo Admin / Reiniciar voto"* para realizar pruebas durante el desarrollo.

6. **Salón de la Fama / Sección Nostalgia (2023 - 2025):**
   - Resumen conmemorativo de los ganadores de MVP, Fails y Grandes Momentos de las tres ediciones anteriores.

7. **Base de Datos / Webhook en Google Sheets:**
   - Se incluye `google-sheets-script.js` listo para recolectar todos los votos en una planilla de cálculo en tiempo real sin costo ni servidores externos.

---

## 📁 Estructura del Proyecto

```
okupa-awards-2026/
├── index.html               # Estructura semántica, header de gala, estados y modal
├── styles.css               # Estilos oscuros, gradientes dorados, brillos y animaciones
├── data.js                  # Configuración, categorías, lista de amigos y datos históricos
├── app.js                   # Lógica reactiva, cuenta regresiva, localStorage y webhooks
├── api/vote.js              # Función serverless (Vercel) que manda cada boleta por mail
├── assets/perfiles/         # Fotos de perfil de los integrantes (<id>.jpg)
├── assets/nominados/        # Fotos nuevas para las opciones de voto
├── google-sheets-script.js  # Script para recibir los votos en Google Sheets
└── README.md                # Instrucciones de uso y personalización
```

---

## 🚀 ¿Cómo Ejecutar la Aplicación?

La aplicación está construida con tecnologías web estándar modernas sin necesidad de proceso de compilación previo.

### Opción 1: Abrir directamente en el navegador
Puedes hacer doble clic en el archivo `index.html` o arrastrarlo a tu navegador favorito (Chrome, Edge, Firefox, Safari).

### Opción 2: Con servidor local (Recomendado)
Desde la terminal en la carpeta `okupa-awards-2026`:

```bash
# Con npx (Node.js)
npx serve .

# O con python
python -m http.server 8080
```
Luego abre `http://localhost:3000` (o el puerto indicado).

---

## ⚙️ ¿Cómo Personalizar los Datos?

Todo el contenido se edita de manera sencilla en **`data.js`**:

### 1. Modificar la Fecha del Cierre
```javascript
config: {
  editionYear: 2026,
  votingDeadline: "2026-12-31T23:59:59", // Ajustá la fecha y hora de la gala
  ...
}
```

### 2. Editar la Lista de Amigos
En `data.js`, añade o quita amigos en el arreglo `OKUPAS` (se usa para el selector de votante y para las categorías donde se vota a cualquiera del grupo):
```javascript
const OKUPAS = [
  { id: "lautaro_leones", name: "Lautaro Leones" },
  ...
];
```

### 3. Editar o Agregar Categorías y Nominados
Cada categoría es una `"terna"` o una `"mencion"` (mención honorífica). En `nominees` va `TODOS_LOS_OKUPAS` para votar a cualquiera de los 8, o una lista propia de opciones (`subtitle` y `desc` son opcionales):
```javascript
{
  id: "laburante",
  type: "terna",
  title: "Laburante del Año",
  icon: "briefcase",
  badgeColor: "gold",
  description: "El que más laburó en todo el 2026.",
  nominees: TODOS_LOS_OKUPAS
},
{
  id: "juego_de_mesa",
  type: "mencion",
  title: "Juego de Mesa del Año",
  icon: "dice-5",
  badgeColor: "gold",
  description: "El juego que más disfrutamos en las juntadas.",
  nominees: [
    { id: "juego_munchkin", name: "Munchkin" },
    ...
  ]
}
```

---

## 📸 Fotos de los Perfiles

Cada integrante toma su foto de `assets/perfiles/<id>.jpg`, donde `<id>` es el id del perfil en `data.js`:

| Integrante | Archivo |
|---|---|
| Joaquín Darsie | `assets/perfiles/joaquin_darsie.jpg` |
| Augusto Costantini | `assets/perfiles/augusto_costantini.jpg` |
| Tomas Garbellotto | `assets/perfiles/tomas_garbellotto.jpg` |
| Santiago Reinaldi | `assets/perfiles/santiago_reinaldi.jpg` |
| Lautaro Ferrero | `assets/perfiles/lautaro_ferrero.jpg` |
| Nacho Pages | `assets/perfiles/nacho_pages.jpg` |
| Lautaro Leones | `assets/perfiles/lautaro_leones.jpg` |
| Tomas Fernández | `assets/perfiles/tomas_fernandez.jpg` |

Si falta una foto se muestran las iniciales en dorado. Usá fotos cuadradas (~400x400) y livianas (menos de 300 KB). Para otro formato (`.png`, `.webp`) cambiá el `avatar` del perfil en `data.js`.

## 🗳️ Fotos de las Opciones de Voto

Cada nominado en `data.js` puede mostrar su imagen de tres formas:

```javascript
// a) Foto nueva: subila a assets/nominados/ (o usá una URL)
{ id: "momento_asado", name: "El Asado Épico", subtitle: "Agus y Franco", desc: "...",
  image: "assets/nominados/asado.jpg" }

// b) Foto de perfil de un integrante
{ id: "mvp_joaco", name: "Joaco", subtitle: "El Rey", desc: "...",
  profiles: ["joaquin_darsie"] }

// c) Varios integrantes: arma un collage con sus fotos de perfil (hasta 4)
{ id: "momento_duo", name: "El Dúo", subtitle: "Augusto y Tomas", desc: "...",
  profiles: ["augusto_costantini", "tomas_garbellotto"] }
```

Si el nominado tiene `image`, esa foto tiene prioridad sobre `profiles`.

## 📧 Votos por Mail

Cada boleta se manda por mail desde la función `api/vote.js` usando [Resend](https://resend.com) (plan gratis: 3.000 mails/mes).
Si el mail no se puede mandar, la página muestra un error y **no** marca el voto como emitido, así la persona puede reintentar.

1. Creá una cuenta en resend.com y generá una **API Key** (empieza con `re_`).
2. En Vercel, cargá estas variables de entorno (Project → Settings → Environment Variables):
   - `RESEND_API_KEY` = tu API key
   - `VOTES_EMAIL_TO` = el mail que recibe los votos (separá varios con coma)
   - `VOTES_EMAIL_FROM` (opcional) = remitente; por defecto `Okupa Awards <onboarding@resend.dev>`
3. Sin dominio propio verificado en Resend, el remitente `onboarding@resend.dev` **solo puede mandar al mail con el que creaste la cuenta de Resend**. Para mandar a otros mails, verificá un dominio en Resend y usá un remitente de ese dominio.

## ▲ Despliegue en Vercel

1. Subí el repo a GitHub y en [vercel.com/new](https://vercel.com/new) importalo.
2. En **Root Directory** elegí `okupa-awards-2026`. Framework Preset: **Other**. No hace falta comando de build.
3. Cargá las variables de entorno del paso anterior y hacé **Deploy**.
4. Cada `git push` a `main` vuelve a desplegar automáticamente.

Para probar la API en tu compu: `npx vercel dev` dentro de `okupa-awards-2026` (con un archivo `.env.local` que tenga las variables). Con `iniciar_servidor.bat` la página funciona, pero sin mandar mails.

---

## 📊 ¿Cómo Conectar los Votos con Google Sheets? (opcional)

1. Abre [Google Sheets](https://sheets.new) y crea una planilla llamada **"Votaciones Okupa Awards 2026"**.
2. Ve al menú **Extensiones > Apps Script**.
3. Pega el código de `google-sheets-script.js`.
4. Haz clic en **Implementar > Nueva implementación**.
5. Selecciona tipo **Aplicación web**, y en *Quién tiene acceso* pon **Cualquier usuario**.
6. Copia la URL terminada en `/exec`.
7. En `data.js`, pégala en `webhookUrl`:
   ```javascript
   webhookUrl: "https://script.google.com/macros/s/TU_CODIGO_AQUI/exec",
   ```
¡Listo! Cada vez que un amigo envíe su boleta, aparecerá una fila nueva con su nombre, fecha y cada uno de sus votos organizados en columnas.

---

## 🔒 Pruebas de Voto Único y Reseteo

- Cuando votes, verás la pantalla de felicitaciones y tu boleta quedará guardada en `localStorage`.
- Si refrescas la página, se mantendrá bloqueada y te mostrará el resumen de tus votos.
- Para volver a probar como votante nuevo durante las pruebas, haz clic en el enlace al pie de la pantalla de confirmación:
  **"Reiniciar voto en este navegador (Modo Admin / Testing)"**.
