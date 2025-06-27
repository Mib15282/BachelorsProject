import { Component } from '@angular/core';
import { TopBarComponent } from "../component/topBar/top-bar/top-bar.component";
import { SideBarLeftComponent } from "../component/sideBarLeft/side-bar-left/side-bar-left.component";
import { CratedInviteComponent } from "../component/crated-invite/crated-invite.component";
import { InviteService } from '../../../services/invite.service';
import { InvitationData } from '../../../data/invitation-data';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-page',
  imports: [TopBarComponent, SideBarLeftComponent, CratedInviteComponent,NgFor,NgIf,CommonModule],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent {

  inviteService:InviteService;
  selectedInvite: InvitationData | null = null; 
  constructor(inviteService:InviteService,private router:Router){
    this.inviteService=inviteService
  }
  
  ngOnInit() {
  this.inviteService.list$().subscribe();
}

openPopup(inv: InvitationData): void {
    this.selectedInvite = inv;
  }

  closePopup(): void {
    this.selectedInvite = null;
  }

  onRemove(inv: InvitationData): void {
  this.inviteService.delete(inv.id!).subscribe({
    next: () => {
      console.log('Șters cu succes');
    },
    error: err => console.error('Eroare la ștergere:', err)
  });
}
  goToEdit(id: number) {
  console.log('→ goToEdit, id =', id);  // ④
  this.router.navigate(['/invites', id, 'edit']);
}

}
