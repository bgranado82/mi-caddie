# Mi Caddie

La app de Borja: sus agentes trabajan, Bob dirige operaciones y nada
se mueve sin su OK. Sincronizada entre iPhone e iPad con Supabase.

## Qué hay aquí
- `index.html` — Mi Caddie: decisiones que esperan OK, carpetas con
  agente y tareas, y login de sincronización.
- `coach.html` — Coach Borja: entreno, dieta, peso y golf.
- `config.js` — conexión con Supabase (URL y clave publicable;
  no son contraseñas, el candado es RLS + tu login).
- `supabase.sql` — ya ejecutado: crea la tabla `app_state` con RLS.
- `manifest.webmanifest` y `sw.js` — para instalarla como app.

## Publicarla en tu GitHub (cuando desbloquees Apple)
1. En github.com crea un repositorio nuevo llamado `mi-caddie`.
2. Sube estos archivos (Add file → Upload files).
3. Settings → Pages → Branch `main` → Save.
4. Tu app quedará en `https://TU-USUARIO.github.io/mi-caddie/`.
5. Ábrela en Safari y «Añadir a pantalla de inicio» en iPhone e iPad.

## Siguientes pasos
1. Sincronizar también los datos de Coach Borja en Supabase.
2. Primer agente de verdad: supermercado, escribiendo en la app.
3. GitHub Actions para que los agentes corran solos a su hora.
