// /plugins/print-bundle-info.js

const path = require('path');
const { statSync } = require('fs');

module.exports = (api) => {
  // 只在 build 模式下生效
  api.onBuildComplete(({ err, stats }) => {
    if (err) {
      console.error('❌ Build failed:', err);
      return;
    }

    const outputPath = stats.compilation.outputOptions.path;
    console.log('umijs自定义插件编写\n✅ Build completed!');
    console.log(`📦 Output directory: ${outputPath}\n`);

    // 获取所有生成的 assets（即打包后的文件）
    const assets = stats.toJson({ assets: true }).assets || [];

    console.log('📊 Bundle sizes:');
    assets.forEach((asset) => {
      if (asset.name.endsWith('.map')) return; // 忽略 source map

      try {
        const filePath = path.join(outputPath, asset.name);
        const sizeInBytes = statSync(filePath).size;
        const sizeInKB = (sizeInBytes / 1024).toFixed(2);
        console.log(`  - ${asset.name}: ${sizeInKB} KB`);
      } catch (e) {
        console.warn(`  ⚠️ Could not read file: ${asset.name}`);
      }
    });
    console.log('');
  });
};