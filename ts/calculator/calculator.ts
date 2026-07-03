type CalculatorType = {
    add: (a: number, b: number) => number;
    sub: (a: number, b: number) => number;
    mul: (a: number, b: number) => number;
    div: (a: number, b: number) => number;
}


function Calculator(): CalculatorType {
    return {
        add: function (a, b) {
            return a + b;
        },
        sub: function (a, b) {
            return a - b;
        },
        mul: function (a, b) {
            return a * b;
        },
        div: function (a, b) {
            return a / b;
        }
    }
}

export { Calculator };