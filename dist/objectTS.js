"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Required
const placeOrder2 = (order) => {
    console.log("order details: ", order);
};
// placeOrder2({})
// placeOrder2({name: "masalchai"})
// placeOrder2({quantity: 2})
placeOrder2({ name: "masalachai", quantity: 2 });
// Partial
const placeOrder3 = (order) => {
    console.log("order details: ", order);
};
placeOrder3({});
placeOrder3({ name: "masalchai" });
placeOrder3({ quantity: 2 });
// Pick
const placeOrder4 = (order) => {
    console.log("order details: ", order);
};
placeOrder4({ name: "masalchai" });
// Omit
const placeOrder5 = (order) => {
    console.log("order details: ", order);
};
placeOrder5({ quantity: 2 });
//# sourceMappingURL=objectTS.js.map