"use client";

import { Button } from "@/components/ui/button";
import { FileTextIcon, GearIcon, ImageIcon, PlusIcon, StackIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { InvitesDialog } from "./invites-dialog";
import { Project } from "@/lib/entities/project.entity";
import { Admin } from "@/lib/entities/admin.entity";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";

type Props = {
  project: Project;
  admin: Admin;
};

export default function Links({ project, admin: adminLogged }: Props) {
  const pathname = usePathname();

  const [adminsList, setAdminsList] = useState(project.admins);

  const removeAdminUI = (adminId: number) => {
    setAdminsList((prevAdmin) => prevAdmin.filter((admin) => admin.id !== adminId));
  };

  return (
    <div className="flex flex-col justify-between h-full px-4 py-4 border-r border-r-tertiary">
      <TooltipProvider delayDuration={100}>
        <div className="flex flex-col items-center justify-center">
          <div className="flex flex-col space-y-6 text-dark-gray">
            <div>
              <Tooltip>
                <Link href={`/${project.physicalName}/models`} passHref legacyBehavior>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`size-8 ${
                        pathname.includes(`/${project.physicalName}/models`) && "text-white bg-tertiary"
                      }`}
                    >
                      <StackIcon className="size-4" />
                    </Button>
                  </TooltipTrigger>
                </Link>

                <TooltipContent side="right" align="center">
                  Models
                </TooltipContent>
              </Tooltip>
            </div>

            <div>
              <Tooltip>
                <TooltipTrigger asChild>
                  {/* <Link href={`/${current}/pages`} passHref legacyBehavior> */}
                  <div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`size-8 ${pathname === `/${project.physicalName}/pages` && "text-white bg-tertiary"}`}
                      disabled
                    >
                      <FileTextIcon className="size-4" />
                    </Button>
                  </div>
                  {/* </Link> */}
                </TooltipTrigger>
                <TooltipContent side="right" align="center">
                  Pages - Coming Soon
                </TooltipContent>
              </Tooltip>
            </div>

            <div>
              <Tooltip>
                <Link href={`/${project.physicalName}/media`} passHref legacyBehavior>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`size-8 ${pathname === `/${project.physicalName}/media` && "text-white bg-tertiary"}`}
                    >
                      <ImageIcon className="size-4" />
                    </Button>
                  </TooltipTrigger>
                </Link>
                <TooltipContent side="right" align="center">
                  Media
                </TooltipContent>
              </Tooltip>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-y-4">
          <div className="flex flex-col -space-y-3">
            {adminsList.map((admin, index) => (
              <div key={admin.id}>
                <Avatar className={`z-[${index}]`}>
                  <AvatarImage src="" />
                  <AvatarFallback>{`${admin.firstname.charAt(0)}${admin.lastname.charAt(0)}`}</AvatarFallback>
                </Avatar>
              </div>
            ))}

            <InvitesDialog
              admins={adminsList as Array<Admin>}
              projectPhysicalName={project.physicalName}
              removeAdminUI={removeAdminUI}
              adminLogged={adminLogged}
            >
              <Button size="icon" className="z-[999]">
                <PlusIcon />
              </Button>
            </InvitesDialog>
          </div>

          <div>
            <Tooltip>
              <Link href={`/${project.physicalName}/settings`} passHref legacyBehavior>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={`text-dark-gray hover:text-white size-8 ${
                      pathname === `/${project.physicalName}/settings` && "text-white bg-tertiary"
                    }`}
                  >
                    <GearIcon className="size-4" />
                  </Button>
                </TooltipTrigger>
              </Link>
              <TooltipContent side="right" align="center">
                Project settings
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </TooltipProvider>
    </div>
  );
}
