import { Component, Input, Output,EventEmitter } from '@angular/core';
import { InviteService } from '../../../../services/invite.service';

@Component({
  selector: 'app-selectable-template',
  imports: [],
  templateUrl: './selectable-template.component.html',
  styleUrl: './selectable-template.component.css'
})
export class SelectableTemplateComponent {

  @Input() imagePath: String = "";
  @Output() templateClicked = new EventEmitter<string>();

  constructor(private inviteService: InviteService){}

  onTemplateSelect(): void{
    //this.templateClicked.emit(this.imagePath.toString());

    this.inviteService.currentInvite.templateUrl = this.imagePath.toString();
    console.log(this.imagePath.toString());
  };


 
}
