let user: number = 10;
// user = "saurav";
console.log(user);

// type Vehicle = {
//     name: string;
//     color: string;
//     quantity: number;
//     printdetails: () => void;
// }

interface Vehicle {
    name: string;
    color: string;
    quantity: number;
    printdetails: () => void;
}

const vehicle: Vehicle = {
    name: "Car",
    color: "Red",
    quantity: 4,
    printdetails: function () {
        console.log(`The ${this.name} is ${this.color} and has ${this.quantity} wheels`);
    }
}
vehicle.printdetails();