{
  class User {
    email: string;
    name: string;
    constructor(email: string, name: string) {
      (this.email = email), (this.name = name);
    }
  }

  const User_1 = new User("bankalmavi1@gmail.com","Bankal Mavi");
  const User_2=new User("amanpradhan@gmail.com","Aman Pradhan");
}
