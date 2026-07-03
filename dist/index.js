let user = 10;
// user = "saurav";
console.log(user);
const vehicle = {
    name: "Car",
    color: "Red",
    quantity: 4,
    printdetails: function () {
        console.log(`The ${this.name} is ${this.color} and has ${this.quantity} wheels`);
    }
};
vehicle.printdetails();
import { Calculator } from "./calculator/calculator.js";
const calc = Calculator();
console.log(calc.add(1, 2));
console.log(calc.sub(1, 2));
console.log(calc.mul(1, 2));
console.log(calc.div(1, 2));
//# sourceMappingURL=index.js.map