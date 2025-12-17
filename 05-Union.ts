// now we can take number and string in same variable

let PhoneNumber: number | string=8218058872

PhoneNumber="8218058872"

type User={
    username:string,
    id:number
}

type Admin={
    name:string,
    id:number
}

let Info:User| Admin={
    name:"Bankal Mavi", 
    id:2708
} // Info could be user type or admin type it work in admin type  bcz i just give it a name not username 

let Data: User| Admin={
    username:"Bankal", 
    id:2708
}

Info={username:"Vnshi",id:2601} // work for user


// for function

// function getDbId(id: number | string){
//     // making some API call
//     console.log(`DB id is : ${id}`);
// }

// getDbId(33);
// getDbId("78");

function getDbId(id:string|Number){
    if(typeof id==="string"){
        id.toUpperCase()
    }
}
getDbId("bankal");

export{}