import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TemplateService {

  constructor() { }

getTemplateImagePaths(): string[] {
    const basePath = 'assets/presetTemplates/';
    return [
      `assets/presetTemplates/template1.jpg`,
      `assets/presetTemplates/template2.jpg`,
      `assets/presetTemplates/template3.jpg`,
      `assets/presetTemplates/template4.jpg`,
      `assets/presetTemplates/template5.jpg`,
      `assets/presetTemplates/template6.jpg`
    ];
  }
}

