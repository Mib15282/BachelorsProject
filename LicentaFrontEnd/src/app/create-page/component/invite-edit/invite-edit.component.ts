import { Component, Input, input } from '@angular/core';
import { InviteService } from '../../../../services/invite.service';
import { InvitationData } from '../../../../data/invitation-data';
import { TemplateService } from '../../../../services/template.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-invite-edit',
  imports: [FormsModule],
  templateUrl: './invite-edit.component.html',
  styleUrl: './invite-edit.component.css'
})
export class InviteEditComponent {
  
  invitationText = '';
  @Input() imagePath = '';

  constructor(
    public inviteService: InviteService,
    private templateService: TemplateService
  ) {}

  get invitationData() {
    return this.inviteService.currentInvite;
  }

  ngOnInit() {
    if (!this.invitationData.templateUrl) {
      this.invitationData.templateUrl =
        this.templateService.getTemplateImagePaths()[0] || '';
    }
  }

  saveText() {
    this.invitationData.text = this.invitationText;
  }
}

