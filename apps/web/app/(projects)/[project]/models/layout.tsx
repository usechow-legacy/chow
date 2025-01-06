import Sidebar from "@/app/(projects)/[project]/models/components/sidebar";

export default async function Layout(props: { children: React.ReactNode; params: Promise<{ project: string }> }) {
  const params = await props.params;

  const { children } = props;

  // return (
  //   <div className="h-full w-full grid grid-rows-1 grid-cols-5">
  //     <Sidebar project={params.project} />
  //     <div className="col-span-4">{children}</div>
  //   </div>
  // );

  return <div>{children}</div>;
}
