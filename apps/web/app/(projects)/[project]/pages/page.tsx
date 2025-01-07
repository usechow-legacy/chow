import { Input, Label, Textarea } from "@repo/ui";

export default async function Page() {
  return (
    <main className="flex h-full m-full p-4 justify-center">
      <div className="grid grid-cols-2 grid-flow-row auto-rows-min gap-2">
        <div className="space-y-2">
          <Label htmlFor={"first"}>Simple input</Label>
          <Input id={"first"} placeholder="Email" type="email" />
        </div>

        <div className="space-y-2">
          <Label htmlFor={"second"}>Simple input</Label>
          <Input id={"second"} placeholder="Email" type="email" />
        </div>

        <div className="space-y-2 col-span-2">
          <Label htmlFor={"area"}>Textarea with helper text</Label>
          <Textarea id={"area"} placeholder="Leave a comment" />
          <p className="mt-2 text-xs text-muted-foreground" role="region" aria-live="polite">
            Please add as many details as you can
          </p>
        </div>
      </div>
    </main>
  );
}
