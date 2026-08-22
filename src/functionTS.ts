function hello(name: string) {
    console.log(name)
}

function ready(name: string, age: number, c: "BCA" | "MCA"): number {
    return 45;
}

function random(name?: string) {

}

function random2(name: string = "user") {
    console.log("hello" + name)
}
random2()