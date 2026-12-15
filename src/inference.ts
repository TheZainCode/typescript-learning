// Inferences
// Task A -- Automatic Inference
const username = "Zain";
const age = 23;
const isDeveloper = true;
const skills = ["HTML", "CSS", "JS", "React", "TailwindCSS"];

// Task B -- Explicit annotations
type User = {
  id: number;
  name: string;
  role: string;
};

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

const selectedUser: User | null = null;
const taskList: Task[] = [];
const totalPrice: number = 1500;

// Functional inference (inferred return type)
function calculateTotal(price: number, quantity: number) {
  return price * quantity;
}

// Explicit function return type
function formatUsername(name: string): string {
  return name.toUpperCase();
}

// Contextual typing
const technologies: string[] = ["HTML", "CSS", "JS", "React", "TailwindCSS"];
technologies.forEach((tech) => {
  console.log(tech.toUpperCase());
});

console.log({
  username,
  age,
  isDeveloper,
  skills,
  selectedUser,
  taskList,
  totalPrice,
  total: calculateTotal(500, 3),
  formattedUser: formatUsername(username),
});