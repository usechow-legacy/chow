import { getSections } from "@/actions/sections.actions";
import { Section } from "@/lib/entities/section.entity";
import AddModel from "./add-model";
import DeleteSectionAlert from "./delete-section-alert";
import SearchModels from "./search-models";
import SectionName from "./section-name";
import { PlusIcon } from "@radix-ui/react-icons";
import { getEntities } from "@/lib/services/entities.service";
import EntityItem from "@/app/(projects)/[project]/models/components/entity-item";
import EntityDialog from "../../components/entity-dialog";

export default async function Sidebar({ project }: { project: string }) {
  const entities = await getEntities({ type: "models", project });
  const sections = await getSections(project);

  if (!sections.success || !sections.data) {
    return (
      <div className="flex flex-row items-center justify-center w-full h-full">
        Error occured loading models, try again later.
      </div>
    );
  }

  const grouped = Object.groupBy(entities, (entity) => entity.section || "no-section");
  const formattedSections: Array<Section> = [];

  if (grouped["no-section"]) {
    formattedSections.push({
      id: 0,
      logicalName: "No section",
      physicalName: "no-section",
      entities: grouped["no-section"] || [],
      sectionFor: "models",
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  delete grouped["no-section"];

  sections.data.forEach((section) => {
    formattedSections.push({ ...section, entities: grouped[section.id] || [] });
  });

  return (
    <div className="flex flex-col px-4 pt-4 space-y-4 border-r border-r-tertiary">
      <div className="flex flex-col space-y-2">
        <div className="flex flex-row items-center justify-between h-8 space-x-2">
          <h2 className="font-medium">Models</h2>

          {/*   <AddModel sections={sections.data}> */}
          {/*     <PlusIcon className="text-dark-gray hover:text-white size-4" /> */}
          {/*   </AddModel> */}
          <EntityDialog project={project} type="models" />
        </div>

        <SearchModels entities={entities} />
      </div>

      <div className="flex flex-col">
        {formattedSections.length > 0 ? (
          formattedSections.map((section) => (
            <div key={section.id} className="flex flex-col text-dark-gray group">
              <div className="flex flex-row items-center justify-between">
                <SectionName section={section} />
                {section.id !== 0 && <DeleteSectionAlert id={section.id} />}
              </div>

              <div className="-mx-4">
                {section && section.entities ? (
                  section.entities.map((model) => <EntityItem key={model.physicalName} entity={model} />)
                ) : (
                  <p className="flex flex-col items-center justify-center w-full py-1 text-xs font-medium text-dark-gray rounded">
                    Empty Section
                  </p>
                )}
              </div>
            </div>
          ))
        ) : (
          <p className="flex flex-col items-center justify-center w-full py-1 text-xs font-medium text-dark-gray rounded">
            No models found
          </p>
        )}
      </div>
    </div>
  );
}
