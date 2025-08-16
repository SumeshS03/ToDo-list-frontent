import axios from "axios";

// Get base URL from .env
const baseurl = import.meta.env.VITE_BASE_URL;

// Function to add a task
export const addTask = async (task) => {
    try {
        const token = localStorage.getItem("token"); // get token from localStorage
        const response = await axios.post(
            `${baseurl}/addtask`,  // endpoint for adding a task
            task,                // task data as body
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Error adding task:", error.response?.data || error.message);
        throw error;
    }
};

export const getalltask = async () => {
    try {
        const token = localStorage.getItem("token");
        const response = await axios.get(`${baseurl}/gettasks`, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error getting all tasks:", error.response?.data || error.message);
        throw error;
    }
};


export const deletetask = async (id) => {
    try {
        const token = localStorage.getItem("token");
        const response = await axios.delete(`${baseurl}/deletetask/${id}`, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
        );
        return response.data;
    } catch (error) {
        console.error("Error deleting task:", error.response?.data || error.message);
        throw error;
    }
};

export const edittask = async (id, task) => {
    try {
        const token = localStorage.getItem("token");
        const response = await axios.put(`${baseurl}/updatetask/${id}`, task, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
        );
        return response.data;
    } catch (error) {
        console.error("Error editing task:", error.response?.data || error.message);
        throw error;
    }
};

export const reorderTasks = async (taskIds) => {
  // body: { taskIds: ["id1","id2","id3", ...] }
  const res = await axios.put(
    `${baseurl}/todos/reorder`,
    { taskIds },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
  return res; // keep status available
};