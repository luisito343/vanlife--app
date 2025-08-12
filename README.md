# VanLife — React Router + MirageJS

Aplicación de alquiler de vans hecha con **React + Vite**, **React Router v6** y un **fake API** con **MirageJS**. Incluye listado y detalle de vans, filtros por tipo via query params, flujo de **login**, **rutas protegidas** para la sección *Host* (Income, Vans, etc.) y estilos en CSS.

> **Estado actual**: vistas implementadas de *Home*, *About* ,*Login*, *Vans list*, *Van detail*, *Host Income*, *Host Vans* 

---


## 🧰 Stack

- **React 18 + Vite**
- **React Router v6** (rutas anidadas, `Outlet`, `Navigate`)
- **Firebase (Firestore Web SDK Lite)** Persistencia en la nube con el SDK “lite” (menor tamaño de bundle).

  Colección principal: vans.

  Lecturas: getDocs(collection(db, "vans")) y consultas por campo (where("id","==", ...)) para detalle.

  Config vía .env (prefijo VITE_):
- **MirageJS** para API falsa (models, seeds, endpoints)
- **CSS** con estilos propios (acento `#FF8C38`)

> Requisitos: **Node.js ≥ 18** y npm/pnpm/yarn.

---

## 🚀 Empezar

```bash
# Clonar
git clone https://github.com/luisito343/vanlife--app.git
cd vanlife--app

# Instalar dependencias
npm install

# Desarrollo\ nnpm run dev
# Abre la URL que imprime Vite (ej. http://localhost:5173)

# Build de producción
npm run build

# Previsualizar build
npm run preview
```

> El servidor MirageJS se inicia automáticamente con la app.

---

## 🔐 Autenticación

- **Fake login** vía `POST /api/login` (MirageJS).
- En éxito, se persiste en `localStorage` un objeto `auth` con `{ user, token }`.
- Las rutas dentro de **/host** están protegidas con un *guard* (`AuthRequired`). Si no hay sesión, se redirige a `/login` guardando la ruta de origen en `location.state.from`.

**Credenciales de demo:**

```
Email: b@b.com
Password: p123
```

**Flujo de login (resumen):**

1. Usuario accede a `/host` → guardián detecta que no hay sesión → `Navigate` a `/login` con `state: { from }`.
2. En `Login`, se envía formulario → `loginUser(email, password)`.
3. Si 200 OK → guardar `{ user, token }` en `localStorage` → `navigate(from)`.
4. Si 401 → mostrar mensaje de error.

---

## 🔌 API (MirageJS)

**Modelos:** `van`, `user`

**Seeds:**

- Vans con `id, name, price, description, imageUrl, type, hostId`.
- Usuario demo `{ id: "123", email: "b@b.com", password: "p123", name: "Bob" }`.

**Endpoints:**

- `GET /api/vans` → listado completo.
- `GET /api/vans/:id` → detalle.
- `GET /api/host/vans` → vans del host autenticado (mock `hostId: "123"`).
- `GET /api/host/vans/:id` → van del host por `id`.
- `POST /api/login` → body `{ email, password }` → `200 { user, token }` | `401 { message }`.

> **Nota:** el handler de `/api/login` devuelve un usuario **sin password**. El `token` es simulado.

---

## 🧭 Rutas

**Públicas**

- `/` → **Home** *(pendiente)*
- `/about` → **About** *(pendiente)*
- `/vans` → listado (con filtros por `?type=simple|rugged|luxury`)
- `/vans/:id` → detalle de van
- `/login` → login + panel de sesión iniciada

**Protegidas** (requieren login)

- `/host` → dashboard *(si lo agregas)*
- `/host/income` → ingresos
- `/host/vans` → vans del host
- `/host/vans/:id` → detalle con tabs (Details / Pricing / Photos)
- `/host/reviews` → *(opcional / pendiente)*

**Patrones de navegación útiles**

- Volver al listado con el mismo filtro: `Link to={"..?type=" + type}` con `relative="path"`.
- Leer query params desde `location.search` con `URLSearchParams`.

---

## 📁 Estructura sugerida

```
src/
  api.js
  server.js            # MirageJS
  App.jsx
  main.jsx
  components/
  pages/
    Home.jsx           # (pendiente)
    About.jsx          # (pendiente)
    Vans/
      Vans.jsx         # listado + filtros (?type=)
      VanDetail.jsx
    Host/
      Dashboard.jsx    # (opcional)
      Income.jsx
      Vans.jsx
      VanDetail.jsx    # tabs Details/Pricing/Photos
    Auth/
      Login.jsx
      AuthRequired.jsx
assets/
  images/
public/
  screenshots/
```

---

## 🎨 Estilos

- Fuente: **Inter**.
- Botón primario naranja `#FF8C38`.
- Tarjetas con borde `rgba(209,213,219)` y sombra suave.
- Componentes estilizados con clases CSS (no CSS-in-JS).

---

## 🧪 Scripts

Ajusta si usas otra herramienta:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

---

## 🛣️ Roadmap / TODO

-

---

## 🤝 Contribuir

¡PRs y sugerencias son bienvenidas! Abre un issue describiendo la mejora o bug.

---

## 📄 Licencia

MIT © 2025 – Luis (luisito343)

