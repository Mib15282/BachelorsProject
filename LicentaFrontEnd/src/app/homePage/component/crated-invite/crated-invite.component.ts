import { Component, EventEmitter, Input, Output } from '@angular/core';
import { InvitationData } from '../../../../data/invitation-data';
import { FormsModule } from '@angular/forms';
import { TimeRemainingPipe } from '../timeRemaining';
import { time } from 'console';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-crated-invite',
  imports: [FormsModule,TimeRemainingPipe,DatePipe],
  templateUrl: './crated-invite.component.html',
  styleUrl: './crated-invite.component.css'
})

export class CratedInviteComponent {

@Input() importedInvite:InvitationData = new InvitationData();
 @Output() moreInfo = new EventEmitter<InvitationData>();  
 
  
  showDetails() {
    this.moreInfo.emit(this.importedInvite);
  }

@Output() edit = new EventEmitter<number>();   // emite doar id
editInvite(event?: Event) {
  event?.stopPropagation();
  this.edit.emit(this.importedInvite.id!);     
}

@Output() remove = new EventEmitter<InvitationData>();
deleteInvite() { this.remove.emit(this.importedInvite); }

}
