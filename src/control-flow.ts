//Step 7 Part 5
//Task A
function processValue(value: string | number | null){
    if(value === null){
        return "No value";
    }

    if(typeof value === "string"){
        return value.toUpperCase();
    }

    return value.toFixed(2);
}

//Task B
type User={
    name: string;
    email?: string;
}
function getEmail(user: User | null):string{
    if(user===null){
        return "User not found";
    }
    if(!user.email){
        return "Email unavailable";
    }
    return user.email.toLowerCase();
}
processValue(null);
processValue("typescript");

getEmail(null);
getEmail({ name: "Zain" });