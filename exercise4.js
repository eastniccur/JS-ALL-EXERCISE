let travelerName = "Alice";
let travelerDestination = "Paris";
let travelerMonth = "June";
let hasPassport = false;
 const createTravelPlan=function(travelerName, travelerDestination, travelerMonth, hasPassport){
    if (hasPassport) {
        return `Hello ${travelerName}! Your trip is possible.`
    } else {
        return `Hello ${travelerName}! Sorry, you cannot travel without a passport.`
    }
}
let travelPlan = createTravelPlan(travelerName, travelerDestination, travelerMonth, hasPassport);
console.log(travelPlan);