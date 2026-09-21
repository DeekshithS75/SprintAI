import ProjectForm from "./ProjectForm";

function CreateProject({ onProjectCreated, onClose }) {
  return (
    <ProjectForm onProjectSaved={onProjectCreated} onClose={onClose} />
  );
}

export default CreateProject;
