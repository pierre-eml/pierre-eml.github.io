// Lists the [BRACKETS] that still need real information. It never blocks the build.
import * as content from '../src/content.js';
const left = [];
const look = (value, where) => {
  if (typeof value === 'string') { if (/\[[^\]]+\]/.test(value)) left.push(`  ${where}: ${value}`); }
  else if (value && typeof value === 'object') for (const k in value) look(value[k], where ? `${where}.${k}` : k);
};
look({ ...content }, '');
console.log(left.length ? `\n${left.length} texts still to complete in src/content.js:\n${left.join('\n')}\n` : '\nAll texts are complete.\n');
