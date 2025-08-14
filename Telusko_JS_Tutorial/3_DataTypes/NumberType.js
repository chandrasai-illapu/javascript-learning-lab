let num1 = 575658757859  // number
let num2 = 4.6
console.log(num1*6 + " " + num2)
console.log(typeof num1 + " " + typeof num2)

let num3 = 1.4e10
console.log(num3)

let num4 = 10_00_00_00_00_00_00_00_00_000
console.log(num4)


let num5 = 5/0
console.log(num5)

let num6 = -5/0
console.log(num6)

let num7 = Number.MAX_VALUE;
console.log(num7)
console.log(num7*10)

let num8 = 1058672896265829637283582538231
console.log(num8) // 1.0586728962658296e+30 we are missing data here
num8 = 1058672896265829637283582538231n  // BigInt
console.log(num8)  // 1058672896265829637283582538231n
// console.log(num8 + 2)  // Cannot mix BigInt and other types, should use explicit conversions
console.log(num8 + 2n)  // convert normal number to big int

let hexDecimalNum = 0xf
let hexDecimalNum2 = 0xff
console.log(hexDecimalNum + " " + hexDecimalNum2)



