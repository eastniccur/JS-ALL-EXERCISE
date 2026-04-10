const createProfile=(name, age, country, favoriteFood, isStudent)=>{
    if(isStudent===true){
        return `${name} is a Student and is ${age} years old, lives in ${country} and loves to eat ${favoriteFood}`
    }else{
        return `${name} is not a Student and is ${age} years old, lives in ${country} and loves to eat ${favoriteFood}`
    }
}

let profile1 = createProfile("John", 25, "USA", "Pizza", true);
let profile2 = createProfile("Jane", 30, "UK", "Sushi", false);
console.log(profile1);
console.log(profile2);