{
  function user<type>(val: type): type {
    return val;
  }

  user(34);

  function value<t>(val: t): t {
    return val;
  }
  value("hlo");

  interface Users {
    name: string;
    age: number;
  }
  const userlist: Users[] = [
    { name: "Bankal Mavi", age: 20 },
    { name: "Ankuhs", age: 19 },
  ];

  const searchUser = <t>(search: t[]): t => {
    return search[0];
  };
  console.log(searchUser(userlist));

  interface Database {
    id: number;
    name: string;
    password: number;
  }

  const Detail = <p extends Database>(detail: p): p => {
    return detail;
  };

  console.log(
    Detail({
      id: 34,
      name: "Bankal Mavi",
      password: 2345432,
    })
  );

  
}
