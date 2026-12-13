//Task A
type User={
    id: number,
    name: string,
    email: string,
    age: number,
    avatar?: string,
    isActive: boolean,
    address:{
        city: string,
        country: string;
    };
};
const user1: User={
    id: 1,
    name: "Zain",
    email: "zain@example.com",
    age: 23,
    avatar: "zain.img",
    isActive: true,
    address:{
        city: "SDK",
        country: "Pakistan",
    },
};
const user2: User={
    id: 2,
    name: "Saad",
    email: "saad@example.com",
    age: 23,
    isActive: false,
    address:{
        city: "RYK",
        country: "Pakistan",
    },
};
type Product={
    readonly id: number,
    name: string,
    price: number,
    description?: string,
    inStock: boolean;
};
const product1 :Product={
    id: 4,
    name: "Mobile",
    price: 20000,
    description: "Mobile uses AI",
    inStock: true,
};
const product2: Product={
    id: 5,
    name: "Tablet",
    price: 35000,
    inStock: false
};
product1.name= "Laptop";
console.log({user1, user2, product1, product2});