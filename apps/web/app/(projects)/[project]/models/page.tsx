import { getSections } from "@/actions/sections.actions";
import { StackIcon } from "@radix-ui/react-icons";
import AddModel from "./components/add-model";

export default async function Page(props: { params: Promise<{ project: string }> }) {
  const params = await props.params;
  const sections = await getSections({ type: "models", project: params.project });

  return <div>models</div>;
}
