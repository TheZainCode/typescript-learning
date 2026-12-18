class Car{
    drive(){
        return "Car is driving";
    }
}
class Bike{
    ride(){
        return "Bike is riding";
    }
}
function operateVehicle( vehicle: Car | Bike){
    if(vehicle instanceof Car){
        console.log(vehicle.drive());
    }else{
        console.log(vehicle.ride());
    }
}
const myCar = new Car();
const myBike = new Bike();

operateVehicle(myCar); // Car is driving
operateVehicle(myBike); // Bike is riding