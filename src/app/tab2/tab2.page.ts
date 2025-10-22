import { Component } from '@angular/core';
import { PhotoGpsService } from '../services/photo-gps.service';

@Component({
  selector: 'app-tab2',
  templateUrl: './tab2.page.html',
  styleUrls: ['./tab2.page.scss'],
  standalone: false
})
export class Tab2Page {
  constructor(public photoService: PhotoGpsService) {}

  addPhotoToGallery() {
    this.photoService.addNewToGallery();
  }
}