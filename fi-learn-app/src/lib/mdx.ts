import path from 'path';
import { promises as fs } from 'fs';

export const getModuleMdxContent = async (mdxPath: string) => {
  const fullPath = path.join(
    process.cwd(),
    'src',
    'content',
    'modules',
    `${mdxPath}.mdx`,
  );

  const content = await fs.readFile(fullPath, 'utf8');
  return content;
};
