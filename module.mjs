import { appRoot } from '@prisma/composer';
import service from './service.mjs';

// The app root: one static site service, no external configuration.
export default appRoot('footballenglish', ({ provision }) => {
  provision(service);
});
