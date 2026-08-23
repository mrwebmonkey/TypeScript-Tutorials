// class info {
//     name: string;
//     age: number;
//     constructor(name: string, age: number) {
//         this.name = name;
//         this.age = age;
//     }
// }
// const emp = new info("CK", 23);
// console.log(emp.name);
// class data {
//     public name: string = "raj"
//     private nameID: number = 101
//     protected sharedCode: number = 1234
//     getID() {
//         return this.nameID;
//     }
// }
// const d1 = new data();
class newData {
    name = "ramji";
    get getName() {
        return this.name;
    }
    set setName(value) {
        if (value != "" && value != " ") {
            this.name = value;
        }
    }
}
class staticName {
    static name = "unknown";
}
console.log(staticName.name);
export {};
//# sourceMappingURL=opp.js.map