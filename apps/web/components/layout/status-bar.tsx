"use client";

import Image from "next/image";
import { Admin } from "@/lib/entities/admin.entity";
import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Project } from "@/lib/entities/project.entity";
import SettingsDropdown from "@/app/(projects)/[project]/components/settings-dropdown";
import { PlusIcon } from "@radix-ui/react-icons";
import { useRouter } from "next/navigation";

type Props = {
  project: string;
  admin: Admin;
  projects: Array<Project>;
};

export default function StatusBar({ project, admin, projects = [] }: Props) {
  const router = useRouter();

  return (
    <div className="flex flex-row items-center justify-between h-16 px-4 border-b border-b-tertiary">
      <div className="flex flex-row items-center space-x-4">
        <div className="size-8">
          <div className="size-8 flex items-center justify-center">
            <Image src={"/logo.png"} alt="Chow logo" width={24} height={24} />
          </div>
        </div>

        <Select
          defaultValue={project}
          onValueChange={(value) => {
            if (value === "new-project") {
              return router.push("/new-project");
            }

            return router.push(`/${value}/models`);
          }}
        >
          <SelectTrigger className="bg-transparent border-none space-x-4">
            <SelectValue placeholder="Project" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="new-project">
              <div className="flex flex-row space-x-1 items-center">
                <PlusIcon className="size-3" />
                <p>New project</p>
              </div>
            </SelectItem>

            <SelectSeparator />

            {projects.map((project) => (
              <SelectItem key={project.id} value={project.physicalName}>
                {project.logicalName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <SettingsDropdown admin={admin} projects={projects} current={project} />
      </div>
    </div>
  );
}
