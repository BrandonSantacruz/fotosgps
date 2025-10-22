import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Geolocation } from '@capacitor/geolocation';

@Injectable({
  providedIn: 'root'
})
export class PhotoGpsService {
  public photos: { photoPath: string, link: string }[] = [];

  constructor() {}

  async addNewToGallery() {
   
    const photo = await Camera.getPhoto({
      quality: 90,
      resultType: CameraResultType.Uri,
      source: CameraSource.Camera
    });

   
    const fileName = new Date().getTime() + '.jpeg';
    const base64Data = await this.readAsBase64(photo);
    await Filesystem.writeFile({
      path: fileName,
      data: base64Data,
      directory: Directory.Data
    });

    // 3. Obtener ubicación
    const coords = await Geolocation.getCurrentPosition();
    const lat = coords.coords.latitude;
    const lng = coords.coords.longitude;
    const mapsLink = `https://www.google.com/maps/@${lat},${lng},15z`;

    // 4. Guardar en arreglo
    this.photos.unshift({
      photoPath: `data:image/jpeg;base64,${base64Data}`,
      link: mapsLink
    });

    // 5. Guardar en archivo txt
    const fileContent = `Foto: ${fileName}\nUbicación: ${mapsLink}\n\n`;
    await Filesystem.appendFile({
      path: 'fotos_y_ubicaciones.txt',
      directory: Directory.Documents,
      data: fileContent,
    });
  }

  private async readAsBase64(photo: any) {
    // Web
    if (photo.webPath) {
      const response = await fetch(photo.webPath);
      const blob = await response.blob();
      return await this.convertBlobToBase64(blob) as string;
    } else {
   
      const file = await Filesystem.readFile({
        path: photo.path!
      });
      return file.data;
    }
  }

  private convertBlobToBase64 = (blob: Blob) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(blob);
  });
}