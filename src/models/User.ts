export class User {
  constructor(
    public username: string,
    public password: string,
    public firstName: string,
    public lastName: string,
    public birthDate: { day: number; month: number; year: number },
    public role: 'admin' | 'gerant' | 'client',
    public address: string
  ) {}

  // For API responses (without password)
  public toAuthJSON() {
    const { password, ...userData } = this;
    return userData;
  }
}