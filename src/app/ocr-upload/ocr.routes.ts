import { Routes } from "@angular/router";
import { OcrUploadComponent } from "./ocr-upload";

export  const OCRRoutes :  Routes = [

    {
        path: 'ocr',
        component: OcrUploadComponent,
    },
    {
        path: '**',
        redirectTo: ''
    }

];

export default OCRRoutes;