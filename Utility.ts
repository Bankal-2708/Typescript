interface Collage{
    name:string,
    location:string,
    students:number,
    branches:number
}

// partial make all the properties optional 
const CollageData:Partial<Collage>={
    name:"MIT Collage",
    location:"Partapur Bypass Meerut",
    students:2000
}

function getData(Data:Partial<Collage>){
    return Data;
}

getData({name:"MIET",location:"Bagpat Bypass Meerut",students:234})

// Required it make it compulsary that each prop. must be filled either it is optional or not

function getData1(Data:Required<Collage>){
    return Data;
}

console.log(getData1({name:"MIET",location:"Bagpat Bypass Meerut",students:234,branches:23}))

// we can read only properties not make changes
const Data1:Readonly<Collage>={
    name:"FIT",
    location:"XYZ",
    students:234,
    branches:23
}

// Data1.name="KITE"

// Pick if we want only some specific properties from the types
const Data2:Pick<Collage, 'name'|'students'>={
    name:"FIT",
    students:234
}
console.log(Data2)

// omit if we want to remove any properties from type or interface
const Data3:Omit<Collage, 'branches'>={
    name:"Subharti",
    location:"Bagpat Bypass",
    students:23
}
console.log(Data3);

// Exclude, remove value from union

type APIStatus='loading'|'error'| 'success';
let APICall:Exclude<APIStatus,'loading'>='success';
APICall='error'
// APICall='loading' 
//  we have remove loading from union
console.log(APICall);

// Extract, opposite of exclude select some properties from union

let APICall2:Extract<APIStatus,'loading' | 'success'>='success';
APICall2='loading';
// APICall2='error'

// NonNullable is use to remove null and undefined from type 

type Randomtype= string | number | null | undefined;
let randomData:NonNullable<Randomtype>=23;
// randomData=null


