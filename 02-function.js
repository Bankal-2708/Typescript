"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function Sum(num) {
    return num + 5;
    // return "hlo"
}
function toUpper(value) {
    return value.toUpperCase();
}
function singUp(name, email, isPaid) { }
//default value
var isLoggedIn = function (name, email, isPaid) {
    if (isPaid === void 0) { isPaid = false; }
};
Sum(5);
toUpper("bankal mavi");
singUp("bankal mavi", "Bankal@gmail.com", true);
isLoggedIn("bankal", "banka@gmail.com");
// let getValu=(myVal:number)=>{
//     if (myVal>5) {
//         return true;
//     }
//     return "50k ok"
// }
// getValu(4)
var heros = ["thor", "ironman", "spideman"];
heros.map(function (hero) {
    return "Hero name is ".concat(hero);
});
