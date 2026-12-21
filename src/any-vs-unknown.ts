function processInput( value:unknown): string | number {
    if(typeof value === "string"){
        return value.toUpperCase();
    }else if(typeof value === "number"){
        return value*2;
    }else{
        return "Unsupported type";
    }
}
console.log(processInput("typescript"));
console.log(processInput(25));
console.log(processInput(true));
console.log(processInput(null));