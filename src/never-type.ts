function throwError ( message: string) : never {
    throw new Error(message);
}
function validateAge ( value: number) : string {
    if(value<0){
        throwError("Age cannot be negative")
    }
    return "Valid age";
}
console.log(validateAge(12));
console.log(validateAge(-4));