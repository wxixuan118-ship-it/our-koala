const { cp, mkdir, rm } = require('node:fs/promises');
const { join } = require('node:path');

const outputDirectory = join(__dirname, 'dist');
const staticFiles = [
  'index.html',
  'recommendations.html',
  'styles.css',
  'recommendations.css',
  'script.js',
  'recommendations.js'
];

async function build() {
  await rm(outputDirectory, { recursive: true, force: true });
  await mkdir(outputDirectory, { recursive: true });
  await Promise.all(
    staticFiles.map((file) => cp(join(__dirname, file), join(outputDirectory, file)))
  );
  console.log(`Built ${staticFiles.length} static files in dist/`);
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
