{
  interface user {
    readonly DBID: number;
    name: string;
    email: string;
    phoneNum?: number;
    id: number;
  }
  const User_1: user = {
    DBID: 2202920100034,
    name: "Bankal Mavi",
    email: "bankalmavi1@gmail.com",
    id: 34,
  };

  const User_2: user = {
    DBID: 2202920100027,
    name: "Aman Mavi",
    email: "amanpardhan@gmail.com",
    id: 23,
  };
}
{
  interface user {
    readonly DBID: number;
    name: string;
    email: string;
    phoneNum?: number;
    id: number;
    StartTrial(): string;
    getCoupne(coupnename: string, value: number): number;
  }

  interface user {
    GithubId: string;
  }

  // we can extend interface
  interface admin extends user {
    role: string;
  }

  //   const Bankal: user = {
  const Bankal: admin = {
    DBID: 2202920100034,
    name: "Bankal Mavi",
    email: "bankalmavi1@gmail.com",
    id: 34,
    GithubId: "bankal-2708",
    role: "learner",
    StartTrial: () => {
      return "If you want to start your free trial CLICK here";
    },

    getCoupne: (name: "bankal2601", off: 30) => {
      return 30;
    },
  };
}
