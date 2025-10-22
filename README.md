# FotosConGPS

Este proyecto es una aplicación que permite tomar fotos y guardar la ubicación donde fueron tomadas. 


## Qué hace la app

- Tomar fotos usando la cámara del dispositivo.
- Guardar la ubicación GPS donde se tomó la foto.
- Guardar todo en un archivo de texto llamado `fotos_y_ubicaciones.txt`.
- Mostrar la foto en la app y un link para abrir la ubicación en Google Maps.

> Los links de Google Maps tienen esta estructura:  
> `https://www.google.com/maps/@LATITUD,LONGITUD`

## Cómo usar

1. Para web:
   - Abrir la terminal en la carpeta del proyecto.
   
     ionic serve
     
   - Aparecerá la app en el navegador, se puede tomar foto y ver el link de la ubicación.  

2. Para Android:
   Android Studio 
   - Agregar la plataforma Android:  
     npm install @capacitor/android
     npx cap add android
     npx cap sync
   - Abrir en Android Studio:  
     npx cap open android
   -crear la apk



## Estructura del proyecto

- `src/app/tab2/` → Página principal de fotos con GPS.
- `src/app/services/photo-gps.service.ts` → Servicio que maneja la cámara, ubicación y guardado en archivo.
- `src/app/tab2/tab2.page.html` → Botón para tomar foto y lista de fotos con links.
- `fotos_y_ubicaciones.txt` → Archivo donde se guardan fotos y links (se crea en Android en Documentos, en web se simula).

## Cómo fue hecho

- Ionic + Angular
- Capacitor para cámara, archivos y geolocalización


Eso es básicamente todo lo que hace la app. No entendí todo lo de Capacitor pero funciona lo esencial.
capturas:
[Captura de pantalla 1](assets/capturas/captura1.png)
[Captura de pantalla 2](assets/capturas/captura2.jpeg)