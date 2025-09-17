import { getDatabase, ref, push, onValue, remove } from "firebase/database";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDgPuEM1rbeM8rPpOSwXbMgWbaVrFHx_-Y",
  authDomain: "glab6-fb59c.firebaseapp.com",
  databaseURL: "https://glab6-fb59c-default-rtdb.firebaseio.com/",
  projectId: "glab6-fb59c",
  storageBucket: "glab6-fb59c.firebasestorage.app",
  messagingSenderId: "959952386116",
  appId: "1:959952386116:web:801fe5de19b860034be411"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export const addTask = async (task) => {
  const tasksRef = ref(database, 'tasks');
  await push(tasksRef, { name: task });
};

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

export const deleteTask = async (id) => {
  const taskRef = ref(database, `tasks/${id}`);
  await remove(taskRef);
};