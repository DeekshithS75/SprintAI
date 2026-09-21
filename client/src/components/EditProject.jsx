import ProjectForm from "./ProjectForm";

function EditProject({ project, onProjectUpdated, onClose }) {
  return (
    <ProjectForm
      mode="edit"
      project={project}
      onProjectSaved={onProjectUpdated}
      onClose={onClose}
    />
  );
}

export default EditProject;
