import { getModels } from "@/actions/models.actions";
import { getSections } from "@/actions/sections.actions";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import EditorContextProvider from "@/contexts/editor.context";
import { Cross2Icon, Pencil1Icon, StackIcon } from "@radix-ui/react-icons";
import dayjs from "dayjs";
import FieldItem from "./field-item";
import SectionSelect from "./section-select";
import SelectFieldType from "./select-field-type";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Entity } from "@/lib/entities/entity.entity";
import EntityName from "./entity-name";
import EntityDescription from "./entity-description";

export default async function ModelSheet({ project, entity }: { project: string; entity: Entity }) {
  const sections = await getSections(project);
  const models = await getModels(project);

  if (!models || !models.success || !models.data) {
    throw new Error("Failed to fetch models data, add error handlers here");
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="flex flex-row space-x-1.5">
          <Pencil1Icon className="size-3.5" /> <span>Update Model</span>
        </Button>
      </SheetTrigger>

      <EditorContextProvider value={{ dialogs: { selectFieldType: false, field: false }, models: models.data }}>
        <SheetContent className="flex flex-col">
          <SheetHeader className="py-4 px-4 space-y-0.5 flex flex-col items-center border-b border-b-tertiary">
            <div className="flex flex-row space-x-0 space-y-0 items-center justify-between w-full">
              <SheetTitle>Edit Model</SheetTitle>

              <SheetClose className="m-0 focus:ring-0 focus-within:ring-0">
                <Cross2Icon className="size-4 m-0" />
              </SheetClose>
            </div>

            <SheetDescription className="text-dark-gray w-full">
              Update your model&apos;s information and fields.
            </SheetDescription>
          </SheetHeader>

          <div className="flex flex-col p-4 space-y-4 text-dark-gray text-sm w-full font-medium">
            <div className="grid grid-cols-[128px_1fr] w-full h-6">
              <p>Name</p>
              <EntityName identifier={entity.physicalName} name={entity.logicalName} />
            </div>

            <div className="grid grid-cols-[128px_1fr] w-full h-6">
              <p>Identifier</p>
              <h2 className="font-medium text-dark-gray">#{entity.physicalName}</h2>
            </div>

            <div className="grid grid-cols-[128px_1fr] w-full h-6">
              <p>Section</p>
              <SectionSelect sections={sections.data || []} defaultValue={entity.section || undefined} update />
            </div>

            <div className="grid grid-cols-[128px_1fr] w-full">
              <p>Description</p>
              <EntityDescription identifier={entity.physicalName} description={entity.description || ""} />
            </div>

            <div className="grid grid-cols-[128px_1fr] w-full h-6">
              <p>Updated At</p>
              <h2>{dayjs(new Date(entity.updatedAt)).format("HH:mm, ddd DD, MMMM")}</h2>
            </div>

            <div className="grid grid-cols-[128px_1fr] w-full h-6">
              <p>Created At</p>
              <h2>{dayjs(new Date(entity.createdAt)).format("HH:mm, ddd DD, MMMM")}</h2>
            </div>
          </div>

          <Separator />

          <div className="flex flex-row items-center justify-between w-full p-4">
            <h3 className="text-xs font-semibold">Fields</h3>

            <SelectFieldType />
          </div>

          <ScrollArea>
            <div className="flex flex-col h-full px-4 space-y-6">
              {entity.fields && entity.fields.length > 0 ? (
                entity.fields.map((field: any) => <FieldItem key={field.id} field={field} />)
              ) : (
                <div className="flex flex-col items-center justify-center w-full h-full space-y-4">
                  <div className="p-3 border border-tertiary rounded-lg">
                    <StackIcon className="text-dark-gray size-4" />
                  </div>

                  <div className="flex flex-col items-center justify-center">
                    <h2 className="font-medium">No fields found</h2>
                    <p className="text-sm text-center text-dark-gray">
                      Create a new one clicking <br /> on the new field button.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </SheetContent>
      </EditorContextProvider>
    </Sheet>
  );
}
