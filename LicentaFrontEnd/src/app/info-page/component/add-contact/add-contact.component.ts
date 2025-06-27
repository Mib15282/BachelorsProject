import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { InviteService } from '../../../../services/invite.service';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-add-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, NgFor, NgIf],
  templateUrl: './add-contact.component.html',
  styleUrls: ['./add-contact.component.css']
})
export class AddContactComponent {

  userName  = '';
  userEmail = '';
  dateAndTime: Date = new Date();
  isDatePicked = false;

  editingIndex: number | null = null;
  editName  = '';
  editEmail = '';

  private router = inject(Router);

  constructor(private inviteService: InviteService) {}

  /** binding scurt către obiectul global din serviciu */
  get inviteModel() {
    return this.inviteService.currentInvite;
  }

  /*–––– contacts ––––*/
  addAndEmpty() {
    this.inviteModel.inviteList.push({
      name:  this.userName.trim(),
      email: this.userEmail.trim()
    });
    this.userName = '';
    this.userEmail = '';
  }

  startEdit(i: number) {
    const c = this.inviteModel.inviteList[i];
    this.editingIndex = i;
    this.editName  = c.name;
    this.editEmail = c.email;
  }

  saveEdit() {
    if (this.editingIndex !== null) {
      this.inviteModel.inviteList[this.editingIndex] = {
        name:  this.editName.trim(),
        email: this.editEmail.trim()
      };
      this.cancelEdit();
    }
  }

  cancelEdit() {
    this.editingIndex = null;
    this.editName  = '';
    this.editEmail = '';
  }

  deleteContact(i: number) {
    this.inviteModel.inviteList.splice(i, 1);
    if (this.editingIndex === i) { this.cancelEdit(); }
  }

  /*–––– date ––––*/
  addEventDate() {
    this.inviteModel.eventDate = this.dateAndTime;
    this.isDatePicked = true;
  }

  /*–––– validation ––––*/
  isInviteValid(): boolean {
  const inv = this.inviteModel;

  this.isDatePicked = !!inv.eventDate;

  const hasContacts = Array.isArray(inv.inviteList) && inv.inviteList.length > 0;
  const hasTemplate = typeof inv.templateUrl === 'string' && inv.templateUrl.trim() !== '';
  const hasText     = typeof inv.text === 'string' && inv.text.trim() !== '';
  const hasDate     = !!inv.eventDate;

  return hasContacts && hasTemplate && hasText && hasDate;
}

saveInvite() {
  if (!this.isInviteValid()) {
    alert('Invitația nu este completă. Completați toate câmpurile!');
    return;
  }

  /* 💡 NU trimitem id */
  delete this.inviteModel.id;
  this.inviteModel.inviteList.forEach(c => delete c.id);

  this.inviteService.save(this.inviteModel).subscribe({
    next: () => {
      this.inviteService.resetCurrent();
      this.router.navigateByUrl('/');
    },
    error: console.error
  });
}

}
