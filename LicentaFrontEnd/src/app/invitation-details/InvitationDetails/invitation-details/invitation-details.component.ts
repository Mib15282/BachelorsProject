import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { InviteService } from '../../../../services/invite.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-invitation-details',
  imports: [CommonModule,RouterLink],
  templateUrl: './invitation-details.component.html',
  styleUrl: './invitation-details.component.css'
})
export class InvitationDetailsComponent {

  constructor(
  private route: ActivatedRoute,
  private inviteService: InviteService
) {}

invitationId!: number;
invitationData: any;

ngOnInit() {
  this.invitationId = Number(this.route.snapshot.paramMap.get('id'));
  this.loadInvitation();
}

loadInvitation() {
  this.inviteService.get(this.invitationId).subscribe({
    next: data => this.invitationData = data,
    error: err => console.error('Invitația nu a putut fi încărcată', err)
  });
}
}
