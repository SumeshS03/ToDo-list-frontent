import React from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { edittask } from "../apifunctions/Todo";

const EditTaskModal = ({ show, handleClose, selectedTask, setSelectedTask, refreshTasks }) => {
  // Save button click
  const handleSave = async () => {
    try {
      const response = await edittask(selectedTask._id, {
        completed: selectedTask.completed, // "true" or "false"
      });

      if (response.message === "Task updated") {
        console.log("status chnage done");
        refreshTasks();   
        handleClose();    
      } else {
        console.error("Edit task failed:", response);
      }
    } catch (error) {
      console.error("Edit task error:", error);
    }
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Edit Task</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          {/* Task Status */}
          <Form.Group>
            <Form.Label>Status</Form.Label>
            <Form.Select
              value={selectedTask?.completed ? "true" : "false"}
              onChange={(e) =>
                setSelectedTask({
                  ...selectedTask,
                  completed: e.target.value, // store as "true"/"false"
                })
              }
            >
              <option value="true">Completed</option>
              <option value="false">Incomplete</option>
            </Form.Select>
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSave}>
          Save Changes
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default EditTaskModal;
