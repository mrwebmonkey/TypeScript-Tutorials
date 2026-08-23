const numbers = [1, 2, 3, 4, 5];
const ages = [23, 21, 24, 555];
const orderList = [
    { name: "masala", price: 10 },
    { name: "elaichi", price: 20 },
];
const number = [1, 2, 3, 4, 5];
// number.push(56)
let chaiOrderTuple;
chaiOrderTuple = ["masala"];
let readyOnlyTuple = [23, 45];
let items;
items = ["name", 23];
var cupSize;
(function (cupSize) {
    cupSize[cupSize["SMALL"] = 1] = "SMALL";
    cupSize[cupSize["MEDIUM"] = 2] = "MEDIUM";
    cupSize[cupSize["LARGE"] = 3] = "LARGE";
})(cupSize || (cupSize = {}));
function size(type) {
    console.log(type);
}
size(cupSize.MEDIUM);
export {};
//# sourceMappingURL=arrayenum.js.map