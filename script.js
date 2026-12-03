
// Personal Lifestyle Management System
// All task records are fictional examples.

const tasks = [
  {
    name: "Wash dishes",
    category: "Household Chores",
    priority: 2,
    completed: false
  },
  {
    name: "Dust furniture",
    category: "Household Chores",
    priority: 3,
    completed: true
  },
  {
    name: "Wash laundry",
    category: "Household Chores",
    priority: 2,
    completed: false
  },
  {
    name: "Pay electric bill",
    category: "Finances",
    priority: 1,
    completed: false
  },
  {
    name: "Review monthly spending",
    category: "Finances",
    priority: 2,
    completed: true
  },
  {
    name: "Schedule annual checkup",
    category: "Health and Wellness",
    priority: 1,
    completed: false
  },
  {
    name: "Practice mindfulness",
    category: "Health and Wellness",
    priority: 3,
    completed: false
  },
  {
    name: "Replace furnace filter",
    category: "Home Maintenance",
    priority: 2,
    completed: false
  },
  {
    name: "Check smoke alarms",
    category: "Home Maintenance",
    priority: 1,
    completed: true
  },
  {
    name: "Create grocery list",
    category: "Grocery Shopping",
    priority: 2,
    completed: false
  }
];

// Step 1: Find unfinished tasks.

function findUnfinishedTasks(taskList) {
  return taskList.filter((task) => task.completed === false);
}

const unfinishedTasks = findUnfinishedTasks(tasks);

console.log(unfinishedTasks);
