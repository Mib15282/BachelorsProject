import { Component, EventEmitter, Input, Output } from '@angular/core';
import { InvitationData } from '../../../../data/invitation-data';
import { FormsModule } from '@angular/forms';
import { TimeRemainingPipe } from '../timeRemaining';
import { DatePipe } from '@angular/common';
import { InviteService } from '../../../../services/invite.service';

@Component({
  selector: 'app-crated-invite',
  standalone: true,                                        
  imports: [FormsModule, TimeRemainingPipe, DatePipe],
  templateUrl: './crated-invite.component.html',
  styleUrls: ['./crated-invite.component.css']             
})

export class CratedInviteComponent {

  constructor(private invitationService: InviteService) {}

  @Input() importedInvite: InvitationData = new InvitationData();
  @Output() moreInfo = new EventEmitter<InvitationData>();
  @Output() edit = new EventEmitter<number>();
  @Output() remove = new EventEmitter<InvitationData>();

  showDetails() {
    this.moreInfo.emit(this.importedInvite);
  }

  editInvite(event?: Event) {
    event?.stopPropagation();
    this.edit.emit(this.importedInvite.id!);
  }

  onSendEmails(invitationId: number) {                     
    this.invitationService.sendEmail(invitationId).subscribe({
      next: () => alert('Invitațiile au fost trimise!'),
      error: () => alert('Eroare la trimiterea email-urilor')
    });
  }

  deleteInvite() {
    this.remove.emit(this.importedInvite);
  }
}
