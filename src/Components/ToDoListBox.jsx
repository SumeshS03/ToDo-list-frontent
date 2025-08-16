import React, { useEffect, useState } from 'react';
import './ToDoListBox.css';
import Input from 'antd/es/input/Input';
import { Button, message } from 'antd';
import { addTask, getalltask } from '../apifunctions/Todo';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { deletetask } from '../apifunctions/Todo';
import { reorderTasks } from '../apifunctions/Todo';
import EditTaskModal from "./EditTaskModal";
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

const ToDoListBox = () => {
  const [taskTitle, setTaskTitle] = useState("");
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [savingOrder, setSavingOrder] = useState(false);

  const handleEditClick = (task) => {
    setSelectedTask(task);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedTask(null);
  };

  // API to add task
  const handleAddTask = async () => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Please login first!");
    if (!taskTitle.trim()) return message.warning("Please enter a task!");

    try {
      const res = await addTask({ title: taskTitle, token });
      message.success("Task added successfully!");
      setTaskTitle("");
      // Add new task to the TOP locally (feels instant)
      setTasks(prev => [res.task, ...prev]);
    } catch (error) {
      message.error("Failed to add task");
      console.error(error);
    }
  };

  // fetch all tasks
  const fetchTasks = async () => {
  try {
    const res = await getalltask();
    // backend already sorts by order
    setTasks(res);
  } catch (error) {
    console.error("Error fetching tasks:", error);
  }
};


  useEffect(() => {
    fetchTasks();
  }, []);

  // delete task
  const handleDelete = async (id) => {
    try {
      const res = await deletetask(id);
      console.log(res.message);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (error) {
      console.error("Delete failed:", error.message || error);
    }
  };

  // helper: reorder array locally
  const arrayReorder = (list, startIndex, endIndex) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return result;
  };

  // drag end handler
  const onDragEnd = async (result) => {
  const { source, destination } = result;
  if (!destination) return;
  if (source.index === destination.index) return;

  const next = arrayReorder(tasks, source.index, destination.index);
  setTasks(next); // instant UI

  try {
    const ids = next.map(t => t._id);
    await reorderTasks(ids);
    await fetchTasks(); // 👈 refresh from backend to stay in sync
  } catch (e) {
    console.error("Reorder error:", e);
    fetchTasks(); // reload tasks if failed
  }
};


  return (
    <div className='container-fluid p-5 todobody'>
      <div className='container text-center'>
        <p className="logo-body text-center">ToDo List 📝</p>

        {/* Input + Add Button */}
        <div className="d-flex align-items-center justify-content-center gap-2">
          <Input
            className='text-center fw-bold'
            placeholder='What’s Your Task Today?'
            style={{ width: "600px" }}
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
          />
          <Button
            type="primary"
            className="fw-bold"
            onClick={handleAddTask}
          >
            Add Task
          </Button>
        </div>

        {savingOrder && (
          <div className="mt-2 small text-muted">Saving order…</div>
        )}

        {/* Render task list with drag & drop */}
        <div className="mt-4 text-center">
          {tasks.length > 0 ? (
            <DragDropContext onDragEnd={onDragEnd}>
              <Droppable droppableId="tasks">
                {(provided) => (
                  <ul
                    className="list-group"
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                  >
                    {tasks.map((task, index) => (
                      <Draggable key={task._id} draggableId={task._id} index={index}>
                        {(providedDrag, snapshot) => (
                          <li
                            ref={providedDrag.innerRef}
                            {...providedDrag.draggableProps}
                            {...providedDrag.dragHandleProps}
                            className={`list-group-item d-flex justify-content-between align-items-center fw-bold ${
                              snapshot.isDragging ? "shadow" : ""
                            }`}
                            style={{
                              ...providedDrag.draggableProps.style,
                              userSelect: "none",
                            }}
                          >
                            <span>{task.title}</span>

                            <span className="d-flex align-items-center">
                              {/* Status */}
                              <span
                                className={`me-3 ${
                                  task.completed ? "text-success" : "text-warning"
                                }`}
                              >
                                {task.completed ? "Completed ✅" : "Incomplete ❌"}
                              </span>

                              {/* Edit & Delete */}
                              <FaEdit
                                className="text-primary me-3 cursor-pointer"
                                onClick={() => handleEditClick(task)}
                              />
                              <MdDelete
                                className="text-danger cursor-pointer"
                                onClick={() => handleDelete(task._id)}
                              />
                            </span>
                          </li>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </ul>
                )}
              </Droppable>
            </DragDropContext>
          ) : (
            <p className="text-muted">No tasks yet. Add one above 👆</p>
          )}
        </div>
      </div>

      {/* Edit modal */}
      <EditTaskModal
        show={showModal}
        handleClose={handleClose}
        selectedTask={selectedTask}
        setSelectedTask={setSelectedTask}
        refreshTasks={fetchTasks}
      />
    </div>
  );
};

export default ToDoListBox;
