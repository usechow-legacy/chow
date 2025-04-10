import { getAdminProjects } from "@/actions/projects.actions";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { redirect } from "next/navigation";

export default async function Page() {
  try {
    const projects = await getAdminProjects();

    if (projects.length > 0) {
      redirect(`/${projects[0]!.physicalName}/models`);
    } else {
      redirect("/new-project");
    }
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    console.log(error);
  }
}
