export const regex = {
  alphanumeric: new RegExp(/^[a-z\d\-_\s]+$/i),
  slug: new RegExp(/^[a-z0-9]+(?:(?:-|_)+[a-z0-9]+)*$/),
};

export const getColumnVisibilyStorageKey = (project: string, model: string) => {
  return `chow-${project}-${model}-columns-visibility`;
};

export const uri = {
  project: {
    index: (project: string) => `/${project}/models`,
  },
};
