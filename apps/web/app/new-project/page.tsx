import ProjectForm from "./components/project-form";

export default function Page() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full space-y-8 text-gray-900">
      <div className="flex flex-col items-center text-center">
        <h2 className="font-medium">Add new project</h2>
        <p className="text-sm text-dark-gray">Start building with chow</p>
      </div>

      <ProjectForm />
    </div>
  );
}
