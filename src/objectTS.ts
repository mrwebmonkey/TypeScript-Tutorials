type chaiOrder = {
    name: string
    quantity: number
}

// Required
const placeOrder2 = (order: Required<chaiOrder>) => {
    console.log("order details: ", order)
}
// placeOrder2({})
// placeOrder2({name: "masalchai"})
// placeOrder2({quantity: 2})
placeOrder2({name: "masalachai", quantity: 2})

// Partial
const placeOrder3 = (order: Partial<chaiOrder>) => {
    console.log("order details: ", order)
}
placeOrder3({})
placeOrder3({name: "masalchai"})
placeOrder3({quantity: 2})

// Pick
const placeOrder4 = (order: Pick<chaiOrder, "name">) => {
    console.log("order details: ", order)
}
placeOrder4({name: "masalchai"})

// Omit
const placeOrder5 = (order: Omit<chaiOrder, "name">) => {
    console.log("order details: ", order)
}
placeOrder5({quantity: 2})

