type TaskStatus= "pending" | "in-progress" | "completed";
function getStatusMessage( status: TaskStatus){
    if(status==="pending"){
        console.log("Task is pending");
    }else if(status==="in-progress"){
        console.log("Task is in-progress");
    }else{
        console.log("Task is completed");
    }
}
function getUserName(name:string | null){
    if(name!==null){
        console.log(name.toUpperCase());
    }else{
        console.log("Name is missing");
    }
}
function compareValues(a:string | number, b:string|number){
    if(a===b){
        console.log("Values are equal")
    }else{
        console.log("Values are different");
    }
}
getStatusMessage("completed");
getStatusMessage("in-progress");
getStatusMessage("pending");

getUserName("Zain");
getUserName(null);

compareValues(12,12);