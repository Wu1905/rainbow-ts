// generate-md.js
const fs = require('fs');
const path = require('path');

const proPath = path.resolve(__dirname, '..');

/**
 * 截取内容中 `// region:test` 前的部分。
 * @param {string} content - 原始文件内容。
 * @returns {string} - 截断后的内容。
 */
function trimBeforeRegion (content) {
  const regionMarker = '// region:test';
  const index = content.indexOf(regionMarker);
  return index !== -1 ? content.slice(0, index).trim() : content.trim();
}

/**
 * 递归处理目录，并生成 Markdown 内容。
 * @param {string} dirPath - 当前要处理的目录路径。
 * @param {number} level - 当前的标题层级（从 1 开始）。
 * @returns {string} - 为该目录及其子目录生成的 Markdown 内容。
 */
function processDirectory (dirPath, level) {
  let mdContent = '';

  if (!fs.existsSync(dirPath) || !fs.statSync(dirPath).isDirectory()) {
    console.warn(`⚠️ 跳过无效目录: ${dirPath}`);
    return '';
  }

  // 生成当前目录的标题
  const dirName = path.basename(dirPath);
  mdContent += `${'#'.repeat(level)} ${dirName}\n\n`;

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });

  // 排序，让文件夹排在文件前面
  entries.sort((a, b) => {
    if (a.isDirectory() && !b.isDirectory()) return -1;
    if (!a.isDirectory() && b.isDirectory()) return 1;
    return a.name.localeCompare(b.name);
  });

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      // 如果是子目录，递归调用，并增加标题层级
      mdContent += processDirectory(fullPath, level + 1);
    } else if (entry.isFile() && entry.name.endsWith('.ts')) {
      try {
        const rawContent = fs.readFileSync(fullPath, 'utf8');
        const trimmedContent = trimBeforeRegion(rawContent);
        // 文件标题层级比其所在目录的标题层级低一级
        mdContent += `${'#'.repeat(level + 1)} ${entry.name}\n\n`;
        mdContent += `\`\`\`rs\n${trimmedContent}\n\`\`\`\n\n`;
      } catch (error) {
        console.error(`❌ 读取文件失败: ${fullPath}`, error);
      }
    }
  }

  return mdContent;
}


/**
 * 为指定的根目录数组生成 Markdown 文本。
 * @param {string[]} rootDirectories - 根目录路径数组。
 * @returns {string} - 完整的 Markdown 内容。
 */
function generateMarkdown (rootDirectories) {
  let mdContent = '';
  for (const dirPath of rootDirectories) {
    // 顶层目录从 level 1 开始
    mdContent += processDirectory(dirPath, 1);
  }
  return mdContent;
}

// --- 主执行逻辑 ---
try {
  const result = generateMarkdown([
    path.join(proPath, "src"),
  ]);
  const outputPath = path.join(proPath, "temp", "output.md");
  fs.mkdirSync(path.dirname(outputPath), { recursive: true }); // 确保输出目录存在
  fs.writeFileSync(outputPath, result, 'utf8');
  console.log(`✅ Markdown 文件已生成：${outputPath}`);
} catch (error) {
  console.error('❌ 生成 Markdown 文件时发生错误:', error);
}