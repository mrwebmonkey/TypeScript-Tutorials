function buy(item: string | number): string {
    if(typeof item == "string") {
        return `you buy ${item}`;
    }
    return `you buy ${item}`;
}

function calcluate(value: unknown): string {
    return `your result is ${value}`;
}
