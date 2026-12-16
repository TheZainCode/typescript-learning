//Part 1
//Task A
type UserRole = "admin" | "editor" | "viewer";
const userRole: UserRole= "admin";
//Task B
const orderStatuses = ["pending", "processing", "shipped", "delivered"] as const;
//Task C
type OrderStatus = (typeof orderStatuses)[number];
//Task D
type Order={
    id: number,
    status: OrderStatus,
    total: number;
}
const order: Order={
    id:1,
    status: "processing",
    total: 5,
};
console.log({ userRole, orderStatuses, order});
