//Interface
interface Employee{
    id: number;
    name: string;
};
interface Employee{
    department: string;
};
const user: Employee={
    id: 1,
    name: "Zain",
    department: "CS",
};
//Type
type Customer={
    id: number;
    name: string;
};
const customer: Customer={
    id: 2,
    name: "Zain",
};
console.log({user, customer});
interface Person{
    id: number;
    name: string;
};
//Interface
interface Developer extends Person{
    skills: string[];
    experience: number;
}
interface SeniorDeveloper extends Developer{
    teamLead: boolean;
};
const seniorDeveloper: SeniorDeveloper={
    id: 3,
    name: "Saad",
    skills: ["HTML", "CSS", "JS"],
    experience: 5,
    teamLead: false,
}
console.log(seniorDeveloper);
//Type intersections
type Product={
    id: number;
    name: string;
    price: number;
};
type Inventory={
    quantity: number;
    inStock: boolean;
};
type StockedProduct = Product & Inventory;
const stockedProduct : StockedProduct={
    id: 4,
    name: "Laptop",
    price: 50000,
    quantity: 12,
    inStock: true,
};
console.log(stockedProduct);
//Union type with type
type OrderStatus = "pending" | "processing" | "shipped" | "delivered";
let orderStatus: OrderStatus = "processing";
console.log("Initail Status:", orderStatus);
orderStatus ="shipped";
console.log("Updated status:", orderStatus);
type PaymentMethod = "cash" | "card" | "bank-transfer";
type Payment ={
    id: number,
    productName: string,
    method: PaymentMethod;
}
const payment: Payment={
    id: 5,
    productName: "Laptop",
    method: "cash",
};

console.log(payment);