# Golazo del día

## Puesta en marcha (una sola vez)
1. Crea en GitHub un repositorio **privado** llamado `golazo`.
2. En el repositorio: "uploading an existing file" y arrastra `src`, `videos`, `build.js` y `README.md`. Pulsa "Commit changes".
3. En dash.cloudflare.com: Workers & Pages > Create > Pages > Connect to Git, y elige `golazo`.
4. Configuración de compilación:
   - Framework preset: None
   - Build command: `node build.js`
   - Build output directory: `public`
5. "Save and Deploy".

## Nombre de los vídeos
`AAAA-MM-DD_goleador_rival_asistente_año_marcador.mp4`

## Añadir retos
Entra en la carpeta `videos` del repositorio > Add file > Upload files > arrastra los vídeos > Commit changes.
La web se actualiza sola. El formato del nombre está en `videos/LEEME.txt`.

Si la web no cambia, mira el registro del último despliegue en Cloudflare: dirá qué vídeo está mal.
