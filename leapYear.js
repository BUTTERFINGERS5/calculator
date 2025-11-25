const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout,
})

function menu() {
    console.log("\nMenu:");
    console.log("1. Check leap year");
    console.log("2. Exit");
}

function leapYearMenu() {
    menu();
    readline.question("Choose an option from the menu above: ", function(option) {
        if (option === "2") {
            console.log("Exiting. Thank you! ;)");
            readline.close();
            return;
        } else if (option === "1") {
            readline.question("Enter the year: ", function(year) {
                year = Number(year);
                if ((year % 4 === 0 && year % 100 != 0) || year % 400 === 0) {
                    console.log(`${year} is a leap year`);
                } else {
                    console.log(`${year} is not a leap year`);
                }
                leapYearMenu();
            });
        } else {
            console.log("Invalid option. Please enter 1 or 2.");
            leapYearMenu();
        }
    });
}

leapYearMenu();
