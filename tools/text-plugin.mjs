import path from 'node:path';
import { isEditableFile, processTexts } from './text-catalog.mjs';

export function textContentPlugin() {
  let root = process.cwd();
  return {
    name: 'cgt-editable-texts',
    enforce: 'pre',
    configResolved(config) { root = config.root; },
    transform(source, id) {
      if (id.includes('?')) return null;
      const file = path.relative(root, id).split(path.sep).join('/');
      if (!isEditableFile(file)) return null;
      const result = processTexts(source, file);
      return result.code === source ? null : { code: result.code, map: null };
    }
  };
}
