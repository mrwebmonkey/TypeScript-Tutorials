interface data {
    readonly id: number
    name: string
    age?: number
}
const info: data = {
    id : 121,
    name : "raj"
}
let naam: string = info.name


interface machine {
    start(value: number): void;
    end(value: number): void;
}


interface A {a: string}
interface B {b: string}
interface C extends A,B {
    c: string
}


// generics
function pair <A, B> (a: A, b: B): [A, B] {
    return [a, b]
}
pair("ram", "sita")
pair("ram", 23)
pair("ram", {})

interface chai<T> {
    name: string
    data: T
}
const newChai: chai<number> = {
    name: "masala",
    data: 78298
}