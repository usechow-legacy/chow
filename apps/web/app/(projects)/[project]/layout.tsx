import { getProjects } from "@/actions/projects.actions";
import Links from "./components/links";
import { getCurrentAdmin } from "@/actions/admins.actions";
import StatusBar from "@/components/layout/status-bar";

export default async function Layout(props: { params: Promise<{ project: string }>; children: React.ReactNode }) {
  const params = await props.params;

  const { children } = props;

  const admin = await getCurrentAdmin();
  if (!admin.success || !admin.data) {
    <div className="w-full h-full flex flex-row items-center justify-center">
      Error occured loading page, try again later.
    </div>;
  }

  const projects = await getProjects();
  if (!projects.success || !projects.data) {
    return (
      <div className="w-full h-full flex flex-row items-center justify-center">
        Error occured loading projects, try again later.
      </div>
    );
  }

  const project = projects.data.find((project) => project.physicalName === params.project);

  return (
    <div className="flex flex-col w-full h-screen no-scrollbar">
      {/* <StatusBar project={params.project} admin={admin.data!} projects={projects.data} /> */}
      {/**/}
      {/* <div className="flex flex-row overflow-hidden w-full h-full"> */}
      {/* <Links project={project!} /> */}
      {children}
      {/* </div> */}
    </div>
  );
}
