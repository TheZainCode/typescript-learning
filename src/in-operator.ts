//Step 7 Part 2
type Admin={
    id: number;
    name: string;
    permissions: string[];
}
type Customer={
    id: number;
    name: string;
    purchaseHistory: string[];
}
function getUserDetails( user: Admin | Customer){
    if("permissions" in user){
        return `Admin Id: ${user.id}, Name: ${user.name}, Permissions: ${user.permissions.join(", ")}`;
    }
    return `Customer Id: ${user.id}, Name: ${user.name}, Purchase History: ${user.purchaseHistory.join(", ")}`;
}
const admin: Admin={
    id: 1,
    name: "Zain",
    permissions: ["Database", "User Data", "Payment"],
}
const customer: Customer={
    id: 2,
    name: "Saad",
    purchaseHistory: ["Books", "Laptop", "Mobile"],
};
console.log(getUserDetails(admin));
console.log(getUserDetails(customer));