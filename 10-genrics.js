{
    function user(val) {
        return val;
    }
    user(34);
    function value(val) {
        return val;
    }
    value("hlo");
    var userlist = [
        { name: "Bankal Mavi", age: 20 },
        { name: "Ankuhs", age: 19 },
    ];
    var searchUser = function (search) {
        return search[0];
    };
    console.log(searchUser(userlist));
    var Detail = function (detail) {
        return detail;
    };
    console.log(Detail({
        id: 34,
        name: "Bankal Mavi",
        password: 2345432,
    }));
}
