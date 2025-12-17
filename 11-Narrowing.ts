{
  type User = { name: string };
  type Admin = { name: string; role: string; isAdmin: boolean };

  function isAdminAccount(account: User | Admin) {
    if ("isAdmin" in account) {
      return account.isAdmin;
    }
  }
}
