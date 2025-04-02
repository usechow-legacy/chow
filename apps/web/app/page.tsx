import { getAdminProjects } from "@/actions/projects.actions";
import { redirect } from "next/navigation";

export default async function Page() {
  const projects = await getAdminProjects();

  if (!projects.success || !projects.data) {
    return (
      <div className="w-full h-full flex flex-row items-center justify-center">
        Error occured loading projects, try again later.
      </div>
    );
  }

  if (projects.data.length > 0) {
    redirect(`/${projects.data[0]!.physicalName}/models`);
  } else {
    redirect("/new-project");
  }
}
