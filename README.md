# Banca Avenc

Simulador educativo de banca digital para seguir un evento desde un formulario hasta un panel de administración. La portada valida el formato y la letra de un DNI de prueba en el navegador. La telemetría envía el tipo de interacción. El análisis de contraseñas y las correlaciones de alias se calculan sobre tres registros ficticios preparados para la práctica.

## Probar en local

Con Node.js 22.12 o posterior y npm, abre una terminal en esta carpeta y ejecuta:

```sh
npm start
```

El primer arranque requiere internet para obtener Wrangler. El comando prepara las tres cuentas de ejemplo en el KV local y arranca la web y la API. Reutiliza los mismos tres identificadores en cada arranque. Abre la dirección que imprima Wrangler (normalmente http://127.0.0.1:8787).

1. En la portada, pulsa el campo **DNI de prueba**, elige **Usar datos de prueba** y pulsa **Simular acceso**. **Cerrar sesión** vuelve al inicio.
2. En otra pestaña abre **/admin/**. La clave local está en `worker/.dev.vars`. Puedes editarla y reiniciar. En un clon nuevo el primer arranque genera una.
3. Pulsa **Actualizar eventos**, abre el JSON del último intento y selecciona **Analizar** en el registro de Jordi. Las correlaciones OSINT usan un catálogo ficticio.

## Despliegue del proyecto original

Desde la raíz, ejecuta `npx wrangler@4 login`, comprueba la cuenta con `npx wrangler@4 whoami` y ejecuta `npm run deploy`. El comando usa explícitamente la configuración de `worker/`. Para el proyecto original se reutilizan el Worker, su secreto ADMIN_PASSWORD y los tres namespaces existentes. En otra cuenta tendrás que crear tus propios namespaces, sustituir sus identificadores y configurar el secreto en ese Worker.

## Estructura

- `frontend/` contiene el formulario de prueba, la cuenta ficticia y el panel.
- `worker/routes/` implementa autenticación, eventos, registros, análisis PASS y correlaciones OSINT.
- `data/` contiene los datos ficticios y los esquemas de referencia.
- `Guia-de-presentacion.pdf` recoge el recorrido para una demostración compartiendo pantalla.

El home representa una sesión de demostración en la pestaña. Las consultas administrativas requieren una sesión validada por el Worker.
