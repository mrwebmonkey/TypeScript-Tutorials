const numbers: number[] = [1, 2, 3, 4, 5]

const ages: Array<number> = [23, 21, 24, 555]

type chai = {
    name: string
    price: number
}
const orderList: chai[] = [
    {name: "masala", price: 10},
    {name: "elaichi", price: 20},
]

const number: readonly number[] = [1, 2, 3, 4, 5]
// number.push(56)

let chaiOrderTuple: [string, number?]
chaiOrderTuple = ["masala"]

let readyOnlyTuple: readonly [number, number] = [23, 45]

let items: [name: string, age: number]
items = ["name", 23]

const enum cupSize {
    SMALL = 1,
    MEDIUM = 2,
    LARGE = 3
}
function size(type: cupSize) {
    console.log(type)
}
size(cupSize.MEDIUM)