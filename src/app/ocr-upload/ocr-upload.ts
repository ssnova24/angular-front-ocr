import { Component } from '@angular/core';
import { OcrService } from '../ocr.service';

@Component({
  selector: 'app-ocr-upload',
  templateUrl: './ocr-upload.html',
  styleUrls: ['./ocr-upload.css']
})
export class OcrUploadComponent {
  extractedText: string = '';

  constructor(private ocrService: OcrService) {}

 loading = false;

onFileSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (file) {
    this.extractedText = '';   // 👈 limpiar texto anterior
    this.loading = true;       // opcional: mostrar spinner

    this.ocrService.uploadImage(file).subscribe({
      next: res => {
        this.extractedText = res.text;
        alert(this.extractedText)
      }
    });
  }
}


}
