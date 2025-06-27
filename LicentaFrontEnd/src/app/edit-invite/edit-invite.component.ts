import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { InviteService } from '../../services/invite.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InvitationData } from '../../data/invitation-data';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TemplateService } from '../../services/template.service';

@Component({
  selector: 'app-edit-invite',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './edit-invite.component.html',
  styleUrls: ['./edit-invite.component.css']
})
export class EditInviteComponent implements OnInit {

  form!: FormGroup;
  contacts: { name: string; email: string }[] = [];


  invite!: InvitationData;
  loading = true;

  
  editingIndex: number | null = null;
  editName = '';
  editEmail = '';

  
  addName = '';
  addEmail = '';

  
  eventTime: string = '12:00'; 

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private fb: FormBuilder,
    private inviteService: InviteService,
    public templateServ:TemplateService
  ) {}
    templates:String[]=[]
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.templates= this.templateServ.getTemplateImagePaths();
    if (!id) {
      console.error('ID-ul este invalid sau lipsă');
      return;
    }
    
    this.inviteService.get(id).subscribe({
      next: inv => {
        this.invite = inv;
        this.contacts = [...inv.inviteList];
        this.buildForm(inv);
        this.loading = false;
        this.eventTime = inv.eventDate.toTimeString().substring(0, 5);
      },
      error: err => {
        console.error('Eroare la preluarea invitației:', err);
        this.loading = false;
      }
    });
  }

  private buildForm(inv: InvitationData) {
    this.form = this.fb.group({
      text:        [inv.text, Validators.required],
      templateUrl: [inv.templateUrl, Validators.required],
      eventDate:   [inv.eventDate.toISOString().substring(0, 10), Validators.required]
    });
  }


  startEdit(i: number) {
    const c = this.contacts[i];
    this.editingIndex = i;
    this.editName = c.name;
    this.editEmail = c.email;
  }

  saveEdit() {
    if (this.editingIndex !== null) {
      this.contacts[this.editingIndex] = {
        name:  this.editName.trim(),
        email: this.editEmail.trim()
      };
      this.cancelEdit();
    }
  }

  cancelEdit() {
    this.editingIndex = null;
    this.editName = '';
    this.editEmail = '';
  }

  deleteContact(i: number) {
    this.contacts.splice(i, 1);
    if (this.editingIndex === i) this.cancelEdit();
  }

  addContact() {
    if (this.addName.trim() && this.addEmail.trim()) {
      this.contacts.push({ name: this.addName.trim(), email: this.addEmail.trim() });
      this.addName = this.addEmail = '';
    }
  }

  save() {
  if (this.form.invalid || this.contacts.length === 0) { return; }

  const raw = this.form.getRawValue();          
  console.table(raw);                
  const patch: InvitationData = {
    ...this.invite,                             
    ...raw,                                     
    id: this.invite.id,
    eventDate: new Date(raw.eventDate),         
    inviteList: this.contacts
  };

  this.inviteService.update(patch).subscribe({
    next: () => this.router.navigateByUrl('/'),
    error: err => console.error('Eroare la salvare:', err)
  });
}
}
