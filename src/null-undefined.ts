//Null and undefined 
const userEmail: string | null = null;
let  selectedProject: string | undefined;
let profileImage: string | null = "zain.img";
profileImage= null;
let userAge: number | undefined;
const userBio : string | null = "Frontend Developer from Pakistan";
if(userBio !== null){
    console.log(userBio.toUpperCase());
}
console.log({userEmail, selectedProject, profileImage, userAge});