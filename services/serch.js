import fs from 'fs'
import readlineSync from 'readline-sync'


export async function SearchPeoplebyName() {
    try{
    
    await fs.promises.readFile("../information/PEOPLE.json", "utf8", (err, callback)=>{
    if (err){
        console.log(err);    
    } else {
        let list = JSON.parse(callback)
        let name = readlineSync.question("enter a name ")
        
        for (let o of list) {
            if (o.name === name){
                console.log(o);
                return }
            
        }
        console.log("The person is not found");
    }
}) 
}
catch (err){
    console.log(err);
    
}
}


export async function SearchPeoplebyAge() {

    fs.readFile("../information/PEOPLE.json", "utf8", (err, callback)=>{
    if (err){
        console.log(err);    
    } else {
        let list = JSON.parse(callback)
        let age = readlineSync.questionInt("enter a age ")
        for (let o of list) {
            if (o.age === age){
                console.log(o);
                return }  
        }
        console.log("The person is not found");
    }
}) 
}

// SearchPeoplebyName()
