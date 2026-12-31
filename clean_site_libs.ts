// Quarto post-render step: removes "devDependencies" from every package.json
// under docs/site_libs and _freeze/site_libs.
//
// R packages such as reactR ship JavaScript libraries together with their
// development manifest, and Quarto copies both. The site never uses those
// dependencies, but GitHub's Dependabot reads them and raises alerts.

async function clean(dir: string): Promise<void> {
  for await (const entry of Deno.readDir(dir)) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory) {
      await clean(path);
    } else if (entry.name === "package.json") {
      const manifest = JSON.parse(await Deno.readTextFile(path));
      if ("devDependencies" in manifest) {
        delete manifest.devDependencies;
        await Deno.writeTextFile(path, JSON.stringify(manifest, null, 2) + "\n");
        console.log(`Removed devDependencies from ${path}`);
      }
    }
  }
}

for (const dir of ["docs/site_libs", "_freeze/site_libs"]) {
  try {
    await clean(dir);
  } catch (error) {
    if (!(error instanceof Deno.errors.NotFound)) throw error;
  }
}
