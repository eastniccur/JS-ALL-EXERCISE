function createLearnerSummary() {

    function learnerName() {
        return "Zakaria";
    }

    function learnerAge() {
        return 21;
    }

    function FavoriteLanguage() {
        return "JavaScript";
    }

    function learnerCity() {
        return "Nairobi";
    }

    // Store nested functions in variables for easy access
    const name = learnerName();
    const age = learnerAge();
    const language = FavoriteLanguage();
    const city = learnerCity();
// Determining learner type based on age
    if (age >= 18) {
    return `${name} is an adult learner from ${city} who loves ${language}`;
} else {
    return `${name} is a young learner from ${city} who loves ${language}`;
}


}
console.log(createLearnerSummary());