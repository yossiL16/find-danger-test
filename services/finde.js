import fs from 'fs'


export async function FindDangerousPeople(){
    fs.readFile("../information/TRANSCRIPTIONS.json", "utf8", (err, callback)=>{
    if (err){
        console.log(err);    
    } else {
        let list = JSON.parse(callback)
        let objectDangerous = {}
        for (let o of list) {
            let listTalck = o.content.toLowerCase().split(' ')
            for(let i of listTalck)
            if (i === "death" || i === "knife" || i === "bomb" || i === "attack"){
                if (o.age.toString() in objectDangerous) {
                    objectDangerous[o.age.toString()] += 1 } 
                else {objectDangerous[o.age.toString()] = 1}
            }
        }
        const result = Object.entries(objectDangerous).sort((b, a) => a[1] - b[1]);
        const endList =[result[0], result[1],result[2]] 
        console.log(endList);
        
    }
}) 
}



