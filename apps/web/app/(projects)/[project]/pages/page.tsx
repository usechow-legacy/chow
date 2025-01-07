import { getSections } from "@/actions/sections.actions";

export default async function Page(props: { params: Promise<{ project: string }> }) {
  const params = await props.params;

  return <main>Hello world!</main>;
}
