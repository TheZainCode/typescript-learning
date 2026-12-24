//Task A
function calculateDiscount( price: number, discount: number) : number{
    return (discount*price)/100;
};
console.log(calculateDiscount(5000,10));
console.log(calculateDiscount(10000, 5));
//Task B
function greetUser( name: string, greeting? :string) : string{
    return `${greeting ?? "Hello"}, ${name}`;
};
console.log(greetUser("Zain","Welcome"));
console.log(greetUser("Saad"));
//Task C
function createUser( name: string, role: string = "viewer") : string{
    return `My name is ${name} and my role is ${role}`;
};
console.log(createUser("Zain"));
console.log(createUser("Saad", "Admin"));