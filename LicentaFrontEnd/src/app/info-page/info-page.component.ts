import { Component } from '@angular/core';
import { TopBarInfoComponent } from "./component/top-bar-info/top-bar-info.component";
import { UserDataComponent } from "./component/user-data/user-data.component";
import { AddContactComponent } from "./component/add-contact/add-contact.component";

@Component({
  selector: 'app-info-page',
  imports: [TopBarInfoComponent, AddContactComponent],
  templateUrl: './info-page.component.html',
  styleUrl: './info-page.component.css'
})
export class InfoPageComponent {

}
