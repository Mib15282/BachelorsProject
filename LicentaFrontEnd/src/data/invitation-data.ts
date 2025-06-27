import { UserData } from "./user-data";

export class InvitationData {
    id?:number;
    templateUrl : string = '';
    text : string = '';
    eventDate : Date = new Date();
    inviteList : UserData[] = [];
}
