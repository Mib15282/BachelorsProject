import { Component } from '@angular/core';
import { SideBarComponent } from "./component/top-bar-create/top-bar-create.component";
import { SideBarCreateComponent } from "./component/side-bar-create/side-bar-create.component";
import { CommonModule } from '@angular/common';
import { InviteEditComponent } from "./component/invite-edit/invite-edit.component";

@Component({
  selector: 'app-create-page',
  imports: [SideBarComponent, SideBarCreateComponent, CommonModule, InviteEditComponent],
  templateUrl: './create-page.component.html',
  styleUrl: './create-page.component.css'
})


export class CreatePageComponent {
  selectedTemplate: string | null = null;

  currentImagePath: string = '';

  onTemplateSelected(template: string): void {
    this.selectedTemplate = template;
}}

