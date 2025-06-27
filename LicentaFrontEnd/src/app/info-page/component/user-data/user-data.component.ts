import { Component } from '@angular/core';
import { InviteService } from '../../../../services/invite.service';
import { FormsModule } from '@angular/forms';
import { UserData } from '../../../../data/user-data';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-user-data',
  imports: [FormsModule,NgFor],
  templateUrl: './user-data.component.html',
  styleUrl: './user-data.component.css'
})

export class UserDataComponent {

  name: string = "";
  email: string = "";
  
  constructor(public inviteService: InviteService){
    
  } 

  addUserData(){
    this.inviteService.currentInvite.inviteList.push(new UserData(this.name, this.email));
    console.log(this.name);
  }
}

