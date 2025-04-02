import { getAdminProjects } from "@/actions/projects.actions";
import { redirect } from "next/navigation";

export default async function Page() {
  const projects = await getAdminProjects();

  if (projects.length > 0) {
    redirect(`/${projects[0]!.physicalName}/models`);
  } else {
    redirect("/new-project");
  }
}
