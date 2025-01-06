import { getSections } from "@/actions/sections.actions";
import { StackIcon } from "@radix-ui/react-icons";

export default async function Page(props: { params: Promise<{ project: string }> }) {
  const params = await props.params;
  const sections = await getSections(params.project);

  if (!sections.success || !sections.data) {
    throw new Error("Failed to fetch sections data, add error handlers here");
  }

  return <main>Hello world!</main>;
}
