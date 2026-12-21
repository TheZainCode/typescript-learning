type PaymentStatus = "pending" | "success" | "failed";
function assertNever( value : never) : never{
    throw new Error (`Unexpected Status: ${value}`);
}
function getPaymentMessage( value: PaymentStatus) : string{
    switch(value){
        case "pending":
            return "Payment is pending";
        case "failed":
            return "Payment is failed";
        case "success":
            return "Payment is successful";
        default:
            return assertNever(value);
    }
}
console.log(getPaymentMessage("pending"));
console.log(getPaymentMessage("success"));
console.log(getPaymentMessage("failed"));