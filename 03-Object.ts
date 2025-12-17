// let object={
//     name:"Bankal mavi",
//     email:"Bankal@gmail.com",
//     isActive: true
// }


// function createUser({name, isPaid,email}:{name:string , isPaid: boolean, email:string}){}

// let newUser={name:"Bankal Mavi",email:"Bankal@gmail.com", isPaid:true}

// createUser(newUser);


// type User={

//     name:string;
//     email:string;
//     isActive: boolean
// }

// function createUser(user:User):User{
//     return {name:"",email:"",isActive:true}
// }

// createUser({name:"",email:"",isActive:true});


type User={
    readonly _id:string;
    name:string;
    email:string;
    isActive: boolean
    caredCardDetail? :number // optional ?
}

let myUser:User={
    _id:"2708",
    name:"Bankal Mavi",
    email:"bankal@gmail.com",
    isActive:true
}

myUser.email="mavibankal2601@gmail.com"


type cardNumber={
    cardNumber:string
}

type cardDate={
    cardDate:string
}

type carddetail=cardNumber & cardDate &{
    cvv:string
}

export{}