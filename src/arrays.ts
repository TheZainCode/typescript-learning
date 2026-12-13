// Arrays
// Primitive Arrays
const usernames: string[] = ["Zain", "Umar", "Noman", "Saad"];
const taskIds: number[] = [10, 30, 70, 50, 60];
const taskStatuses: boolean[] = [true, false, true, true, false];

// Task Object type
type Task = {
  id: number;
  title: string;
  completed: boolean;
  priority: string;
};

const findId = 4;

const tasks: Task[] = [
  {
    id: 1,
    title: "Learn HTML",
    completed: true,
    priority: "First",
  },
  {
    id: 2,
    title: "Learn CSS",
    completed: true,
    priority: "Second",
  },
  {
    id: 3,
    title: "Learn JS",
    completed: true,
    priority: "Third",
  },
];

// Add a new task using push()
tasks.push({
  id: 4,
  title: "Learn React",
  completed: true,
  priority: "Fourth",
});

// Find a task using find()
const foundTask = tasks.find((task) => task.id === findId);

// Filter completed tasks using filter()
const completedTasks = tasks.filter((task) => task.completed);

// Readonly Array
const userRoles: readonly string[] = ["admin", "editor", "viewer"];

// For use
console.log({
  usernames,
  taskIds,
  taskStatuses,
  tasks,
  foundTask,
  completedTasks,
  userRoles,
});