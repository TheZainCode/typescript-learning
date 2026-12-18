//Task A
function formatValue (value: string | number){
    if(typeof value === "string"){
        return value.toUpperCase();
    }
    return value.toFixed(2);
};
//Task B
function printUserName( name: string | null){
    if(typeof name === "string"){
      console.log(name.toUpperCase());
      return;
    }
    console.log("No username available");
}
//Task C
function getLength(value: string | string []){
    if(typeof value === "string"){
        return value.length;
    }
    return value.length;
}
//Task D
formatValue("Zain");
formatValue(12);

printUserName("Zain");
printUserName(null);

getLength("TypeScript");
getLength(["Zain", "Aslam", "Umar", "Saad"]);