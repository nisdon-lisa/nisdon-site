import os from 'node:os';
import { syncBuiltinESMExports } from 'node:module';

os.hostname = () => 'codex-host';
syncBuiltinESMExports();

await import('file:///C:/Users/shadi/AppData/Local/pnpm/store/v11/links/@/vercel/50.22.1/feb0543053d965c835aa8d42df8e743af0ff0d8b507020762a60fd5ebfac2e82/node_modules/vercel/dist/index.js');
