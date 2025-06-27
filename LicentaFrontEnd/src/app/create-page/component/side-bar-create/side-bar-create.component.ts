import { Component } from '@angular/core';
import { TemplateService } from '../../../../services/template.service';
import { NgFor } from '@angular/common';
import { EventEmitter, Output } from '@angular/core';
import { SelectableTemplateComponent } from "../selectable-template/selectable-template.component";

@Component({
  selector: 'app-side-bar-create',
  imports: [NgFor, SelectableTemplateComponent],
  templateUrl: './side-bar-create.component.html',
  styleUrl: './side-bar-create.component.css'
})
export class SideBarCreateComponent {
  templates:string[]=[];
  constructor(private templateService: TemplateService){}
  
  ngOnInit():void{
    this.templates = this.templateService.getTemplateImagePaths();
    console.log(this.templates.toString());
    }
  
    @Output() templateSelected = new EventEmitter<string>();

  onSelectTemplate(template: string): void {
    this.templateSelected.emit(template);

}}


