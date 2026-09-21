import TaskForm from "./TaskForm";

function CreateTask({ projectId, onTaskCreated, onClose }) {
  return (
    <TaskForm
      projectId={projectId}
      onTaskSaved={onTaskCreated}
      onClose={onClose}
    />
  );
}

export default CreateTask;
