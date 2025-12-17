import fs from 'fs'

const url = 'https://spiestestserver-j49p.onrender.com'

export async function GetPeopleList() {
    try {
    const res = await fetch(`${url}/people`);
    const data = await res.json();
    let json = JSON.stringify(data)
    console.log(data);
    

    fs.writeFile('PEOPLE.json', json, (err)=> {
    if (err) {console.error(err)} 
    else {console.log("file PEOPLE written successfully");}}) 
} catch (err) {
    console.log(err);
}}


export async function GetCallRecords() {
    try {
    const res = await fetch(`${url}/transcriptions`);
    const data = await res.json();
    let json = JSON.stringify(data)
    console.log(data);
    

    fs.writeFile('TRANSCRIPTIONS.json', json, (err)=> {
    if (err) {console.error(err)} 
    else {console.log("file TRANSCRIPTIONS written successfully");}}) 
} catch (err) {
    console.log(err);
}
}







