// GitHub Pages serves project sites below /<repository>/; application links
// currently use root-relative URLs. Adapt the generated files for that host.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const prefix = '/rizik-design';
const routes = 'about|articles|cart|catalog|checkout|contacts|delivery|home-original|home-simple|my-account|personal-data-consent|privacy-policy|playground|presentation|preview|product|search';
const routeUrl = new RegExp(`(["'\x60])/(?:${routes})(?=/|[?#"'\x60])`, 'g');

async function update(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) await update(file);
    else if (/\.(?:html|js)$/.test(entry.name)) {
      const original = await readFile(file, 'utf8');
      const updated = original
        .replace(routeUrl, match => match[0] + prefix + match.slice(1))
        .replace(/(href|action)=(['"])\/(?=[?#'"])/g, `$1=$2${prefix}/`);
      if (updated !== original) await writeFile(file, updated);
    }
  }
}

await update('dist');
