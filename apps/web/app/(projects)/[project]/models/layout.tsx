import Sidebar from "@/app/(projects)/[project]/models/components/sidebar";

export default function Layout({ children, params }: { children: React.ReactNode; params: { project: string } }) {
  return (
    <div className="h-full w-full grid grid-rows-1 grid-cols-5">
      <Sidebar project={params.project} />
      <div className="col-span-4">{children}</div>
    </div>
  );
}
