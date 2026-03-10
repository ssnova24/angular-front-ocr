import { Routes } from '@angular/router';
import { OcrUploadComponent } from './ocr-upload/ocr-upload';

export const routes: Routes = [
    {
        path: '',
        loadChildren: ()=> import('./ocr-upload/ocr.routes')
    }
];
