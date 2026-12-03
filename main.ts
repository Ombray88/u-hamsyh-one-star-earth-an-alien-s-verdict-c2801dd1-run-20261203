import * as fs from 'fs/promises';
import * as path from 'path';

// Writes an alien review text to the output directory asynchronously.
const reviewText =
  'The valet parking queue on the primary continental crust took forty minutes just to clear the entrance ramp, resulting in severe orbital realignment penalties. One star for subterranean traffic management.';

async function main() {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  await fs.mkdir(outputDir, { recursive: true });
  const filePath = path.join(outputDir, 'entry.txt');
  await fs.writeFile(filePath, reviewText, 'utf-8');

  console.log(`Successfully wrote review to ${filePath} (${reviewText.length} characters).`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
