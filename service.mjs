import { compute } from '@prisma/composer-prisma-cloud';
import node from '@prisma/composer/node';

// The static site service: serves the built files (dist/) over HTTP.
export default compute({
  name: 'site',
  deps: {},
  build: node({
    module: import.meta.url,
    dir: './dist',
    entry: './server.mjs',
    dependencies: 'external',
  }),
});
