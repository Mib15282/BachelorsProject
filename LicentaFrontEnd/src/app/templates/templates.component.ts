import { Component, Inject, Input } from '@angular/core';
import { TopBarTemplatesComponent } from "./component/top-bar-templates/top-bar-templates.component";
import { NgFor } from '@angular/common';
import { SelectableTemplateComponent } from '../create-page/component/selectable-template/selectable-template.component';
import { TemplatesBodyComponent } from './component/templates-body/templates-body.component';

@Component({
  selector: 'app-templates',
  imports: [TopBarTemplatesComponent,TemplatesBodyComponent,],
  templateUrl: './templates.component.html',
  styleUrl: './templates.component.css'
})
export class TemplatesComponent {
  
  
  

}
