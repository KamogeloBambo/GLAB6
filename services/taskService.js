import { ref, push, onValue, remove } from "firebase/database";
import { database } from "../firebase/config";

// Add a new task
export const addTask = async (task) => {
  const tasksRef = ref(database, 'tasks');
  await push(tasksRef, { name: task });
};

// Get all tasks
export const getTasks = () => {
  return new Promise((resolve) => {
    const tasksRef = ref(database, 'tasks');
    onValue(tasksRef, (snapshot) => {
      const data = snapshot.val();
      const tasks = data ? Object.keys(data).map(key => ({ id: key, ...data[key] })) : [];
      resolve(tasks);
    });
  });
};

// Delete task
export const deleteTask = async (id) => {
  const taskRef = ref(database, `tasks/${id}`);
  await remove(taskRef);
};
