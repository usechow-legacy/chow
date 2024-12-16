import { container } from './setup';

export default async () => {
  await container.stop();
};
