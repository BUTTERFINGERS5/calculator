const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout,
})

function menu(){
    console.log("\n menu");
    console.log("1. Addition");
    console.log("2. Subtraction");
    console.log("3. Multiplication");
    console.log("4. Division");
    console.log("5. Exit");
}

function calculator(){
    menu();

    readline.question("choose an operation from the menu above : ", function(option){
        if (option === "5"){
            console.log("exiting thankyou ;)");
            readline.close();
            return;
        }
        else if(["1","2","3","4"].includes(option)){
            readline.question("enter first number: ", function(num1){
                readline.question("enter second number: ", function(num2){
                    num1 = Number(num1);
                    num2 = Number(num2);
                    let result;

                    switch(option){
                        case "1": 
                            result = num1 + num2;
                            break;
                        case "2": 
                            result = num1 - num2;
                            break;
                        case "3": 
                            result = num1 * num2;
                            break;
                        case "4": 
                            result = num1 / num2;
                            break;
                    }
                    console.log(`result is : ${result}`);
                    calculator(); // repeat menu
                });
            });
        }
        else {
            console.log("invalid option");
            calculator(); // repeat menu
        }
    });
}

calculator();
