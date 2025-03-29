import React from "react";

export default function Page() {
  return <div>Settings</div>;
}

// import { getProject } from "@/actions/projects.actions";
// import { getApiKeys } from "@/actions/settings.actions";
// import { Button } from "@/components/ui/button";
// import Image from "next/image";
// import { DataTable } from "./components/api-key/table";
// import ProjectName from "./components/project-name";
// import AddApiKey from "./components/api-key/add-api-key";
// import { PlusIcon } from "@radix-ui/react-icons";
//
// export default async function Page(props: { params: Promise<{ project: string }> }) {
//   const params = await props.params;
//   const project = await getProject(params.project);
//   const apiKeys = await getApiKeys(params.project);
//
//   if (!project || !project.success || !project.data) {
//     return <div>Error loading project.</div>;
//   }
//
//   if (!apiKeys || !apiKeys.success || !apiKeys.data) {
//     return <div>Error loading keys.</div>;
//   }
//
//   return (
//     <div className="flex flex-col w-full h-full">
//       <div className="flex flex-row items-center p-4 border-b border-b-tertiary">
//         <h2 className="font-medium cursor-pointer select-none">Project Settings</h2>
//       </div>
//
//       {/* INFO */}
//       <div className="w-full">
//         <div className="grid grid-cols-[512px_1fr] px-4 py-8 border-b border-b-tertiary items-center">
//           <div className="">
//             <h2 className="font-medium">Project Name</h2>
//             <p className="text-sm text-dark-gray">Update the project display name.</p>
//           </div>
//
//           <div className="flex flex-col w-min">
//             <ProjectName name={project.data.logicalName} />
//             <p className="text-sm text-dark-gray">#{project.data.physicalName}</p>
//           </div>
//         </div>
//       </div>
//
//       {/* LOGO */}
//       <div className="w-full">
//         <div className="grid grid-cols-[512px_1fr] px-4 py-8 border-b border-b-tertiary">
//           <div className="">
//             <h2 className="font-medium">Project Logo</h2>
//             <p className="text-sm text-dark-gray">Update or remove your projects logo.</p>
//           </div>
//
//           <div className="flex flex-col space-y-2 w-min">
//             <div className="relative w-64 rounded-lg aspect-video bg-secondary">
//               {project.data.logo ? (
//                 <Image
//                   src={project.data.logo.path}
//                   alt={project.data.logicalName}
//                   fill
//                   className="object-contain p-4"
//                 />
//               ) : (
//                 <div className="w-full h-full flex items-center justify-center">
//                   <p className="font-semibold text-dak-gray capitalize">{project.data.physicalName}</p>
//                 </div>
//               )}
//             </div>
//
//             <div className="flex flex-row items-center justify-end">
//               <Button variant="ghost" size="sm">
//                 Remove
//               </Button>
//
//               <Button size="sm" className="text-primary-600 hover:text-primary-600 hover:bg-primary-50">
//                 Update
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>
//
//       {/* API KEYS */}
//       <div className="w-full">
//         <div className="grid grid-cols-[512px_1fr] px-4 py-8 border-b border-b-tertiary">
//           <div>
//             <h2 className="font-medium">API Keys</h2>
//             <p className="text-sm text-dark-gray">Manage your project&apos;s API Keys.</p>
//           </div>
//
//           <div className="flex flex-col items-end space-y-2">
//             <div className="w-full">
//               <DataTable data={apiKeys.data} />
//             </div>
//
//             <AddApiKey>
//               <Button variant="ghost" size="sm">
//                 <span>Add new key</span>
//               </Button>
//             </AddApiKey>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
