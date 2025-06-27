import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { TemplateService } from '../../../../services/template.service';

@Component({
  selector: 'app-templates-body',
  imports: [NgFor],
  templateUrl: './templates-body.component.html',
  styleUrl: './templates-body.component.css'
})
export class TemplatesBodyComponent {
templates:string[]=[]
  constructor(private templateService:TemplateService){}
  
  ngOnInit():void{
    this.templates=this.templateService.getTemplateImagePaths();
    console.log(this.templates)
  }
}
