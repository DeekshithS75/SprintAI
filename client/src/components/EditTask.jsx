import TaskForm from "./TaskForm";

function EditTask({ task, onTaskUpdated, onClose }) {
  return (
    <TaskForm
      mode="edit"
      task={task}
      onTaskSaved={onTaskUpdated}
      onClose={onClose}
    />
  );
}

export default EditTask;
