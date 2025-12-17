function Sum(num: number): number {
    return num+5;
    // return "hlo"
}

function toUpper(value: string){
    return value.toUpperCase()
}

function singUp(name: string, email: string, isPaid:boolean){}
//default value
let isLoggedIn=(name: string, email:string, isPaid: boolean=false )=>{}

Sum(5);
toUpper("bankal mavi");
singUp("bankal mavi","Bankal@gmail.com",true)
isLoggedIn("bankal","banka@gmail.com")


// let getValu=(myVal:number)=>{
//     if (myVal>5) {
//         return true;
//     }
//     return "50k ok"
// }

// getValu(4)


let heros=["thor","ironman","spideman"]
heros.map((hero):string=>{
    return `Hero name is ${hero}`;
})


export{}