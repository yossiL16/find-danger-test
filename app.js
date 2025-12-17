import {GetPeopleList, GetCallRecords} from './information/getURL.js'
import {SearchPeoplebyName,SearchPeoplebyAge} from './services/serch.js'
import {FindDangerousPeople} from './services/finde.js'
import readlineSync from 'readline-sync'


let flag = true
while (flag){
    console.log(`___welcome___
        1) Get People List
        2) Get Call Records/Transcriptions
        3) Search People by Name
        4) Search People by Age
        5) Find Dangerous People
        6) exit`);

        let num = readlineSync.questionInt("enter a number ")

        switch(num) {
            case 1:
                await GetPeopleList();
                break

            case 2:
                GetCallRecords()
                break

            case 3:
                await SearchPeoplebyName()
                break

            case 4:
                SearchPeoplebyAge()
                break

            case 5:
                FindDangerousPeople()
                break

            case 6:
                console.log("bayy");
                flag = false
                break
        } 


        
    
}


