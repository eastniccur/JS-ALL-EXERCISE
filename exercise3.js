function showClubName(){
    console.log("Manchester United");
}
function getClubName(){
    return "Manchester United";
}
let clubName=showClubName();
let clubName2=getClubName();
console.log(clubName);
console.log(clubName2);
function createClubMessage(clubName, meetingDay, isOpen){
    if(isOpen===true){
        return `The ${clubName} club meets on ${meetingDay} and is open.`;
    }else{
        return `The ${clubName} club meets on ${meetingDay} but is currently closed.`;
    }
}
let message1=createClubMessage("Manchester United", "Monday", true);
let message2=createClubMessage("Manchester United", "Monday", false);
console.log(message1);
console.log(message2);