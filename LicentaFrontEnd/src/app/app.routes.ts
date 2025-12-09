import { Routes } from '@angular/router';
import { HomePageComponent } from './homePage/home-page/home-page.component';
import { CreatePageComponent } from './create-page/create-page.component';
import { InfoPageComponent } from './info-page/info-page.component';
import { TemplatesComponent } from './templates/templates.component';
import { HowWeWorkPageComponent } from './how-we-work-page/how-we-work-page.component';
import { AboutUsPageComponent } from './about-us-page/about-us-page.component';
import { EditInviteComponent } from './edit-invite/edit-invite.component';
import { InvitationDetailsComponent } from './invitation-details/InvitationDetails/invitation-details/invitation-details.component';


export const routes: Routes = [
    {path:"",component:HomePageComponent,title:"Site Invitatii"},
    {path:"create",component:CreatePageComponent,title:"Create Page"},
    {path:"info-page",component:InfoPageComponent,title:"Info Page"},
    {path:"templates",component:TemplatesComponent,title:"Templates Page"},
    {path:"howWeWork",component:HowWeWorkPageComponent,title:"How We Work"},
    {path:"aboutUs",component:AboutUsPageComponent,title:"About Us"},
    {path:"invites/:id/edit",component:EditInviteComponent,title:"Edit your Invite"},
    {path:"invites/:id",component:InvitationDetailsComponent,title:"Invitation"}
];
