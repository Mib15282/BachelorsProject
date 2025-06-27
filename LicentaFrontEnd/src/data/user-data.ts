export class UserData {
  id?:number;
  email: string = '';
  name: string = '';

  constructor(name: string, email:string ){
    this.name = name;
    this.email = email;
  }
}
