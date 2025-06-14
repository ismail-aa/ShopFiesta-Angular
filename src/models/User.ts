class User {
    // readonly permet d’empêcher les assignations en dehors du constructeur.
    private _firstName: String = "";
    public get firstName(): String {
        return this._firstName;
    }
    public set firstName(value: String) {
        this._firstName = value;
    }

    private _lastName?: String | undefined = "";
    public get lastName(): String | undefined {
        return this._lastName;
    }
    public set lastName(value: String | undefined) {
        this._lastName = value;
    }

    private _age?: Number | undefined;
    public get age(): Number | undefined {
        return this._age;
    }
    public set age(value: Number | undefined) {
        this._age = value;
    }

    private _userType: userType = userType.Guest;
    public get userType(): userType {
        return this._userType;
    }
    public set userType(value: userType) {
        this._userType = value;
    }

    private _username: string = "";
    public get username(): string {
        return this._username;
    }
    public set username(value: string) {
        this._username = value;
    }

    private _password: string = "";
    public get password(): string {
        return this._password;
    }
    public set password(value: string) {
        this._password = value;
    }

    private _role: string = "";
    public get role(): string {
        return this._role;
    }
    public set role(value: string) {
        this._role = value;
    }

    private _address: string = "";
    public get address(): string {
        return this._address;
    }
    public set address(value: string) {
        this._address = value;
    }

    constructor(readonly userId: String){
        
    }

    public fullName(): String{
        return this.firstName + " " + this.lastName
    }

    public greetUser(){
        return this.userType.toString() + "\nHello "+ this.fullName()
    }
}

enum userType {
    Admin = "Admin",
    Member = "Member",
    Guest = "Guest"
  }

  let user: User = new User("APLLLK");
  user.lastName = "Chaimae"
  user.firstName = "Angular"
  
  console.log(user.greetUser())

