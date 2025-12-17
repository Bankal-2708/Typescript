"use strict";
// now we can take number and string in same variable
Object.defineProperty(exports, "__esModule", { value: true });
var PhoneNumber = 8218058872;
PhoneNumber = "8218058872";
var Info = {
    name: "Bankal Mavi",
    id: 2708
}; // Info could be user type or admin type it work in admin type  bcz i just give it a name not username 
var Data = {
    username: "Bankal",
    id: 2708
};
Info = { username: "Vnshi", id: 2601 }; // work for user
// for function
// function getDbId(id: number | string){
//     // making some API call
//     console.log(`DB id is : ${id}`);
// }
// getDbId(33);
// getDbId("78");
function getDbId(id) {
    if (typeof id === "string") {
        id.toUpperCase();
    }
}
getDbId("bankal");
