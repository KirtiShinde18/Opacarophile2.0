const fs = require('fs');
const path = require('path');

const screensDir = path.join(__dirname, 'mobile', 'screens');

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  
  if (!content.includes('SafeAreaView')) return;
  if (content.includes("from 'react-native-safe-area-context'")) {
      // Check if SafeAreaView is already imported from there
      if(content.match(/import\s*\{[^}]*SafeAreaView[^}]*\}\s*from\s*['"]react-native-safe-area-context['"]/)) {
          return;
      }
  }

  // Find react-native import and remove SafeAreaView
  let rnImportRegex = /import\s*\{([^}]*)\}\s*from\s*['"]react-native['"]/;
  let match = content.match(rnImportRegex);
  
  if (match) {
    let importedItems = match[1];
    if (importedItems.includes('SafeAreaView')) {
      // Remove SafeAreaView from the list
      let newItems = importedItems.split(',').map(s => s.trim()).filter(s => s !== 'SafeAreaView' && s !== '');
      
      let newImport = '';
      if (newItems.length > 0) {
          newImport = `import {\n  ${newItems.join(',\n  ')}\n} from 'react-native';`;
      }
      
      content = content.replace(match[0], newImport);
      
      // Add safe area context import below react-native or at the top
      // Let's just add it after the newImport or if it was removed completely, at the top.
      const safeAreaImport = `\nimport { SafeAreaView } from 'react-native-safe-area-context';`;
      if (newImport) {
          content = content.replace(newImport, newImport + safeAreaImport);
      } else {
          content = safeAreaImport + '\n' + content;
      }
      
      fs.writeFileSync(filePath, content, 'utf-8');
      console.log(`Fixed ${filePath}`);
    }
  }
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      fixFile(fullPath);
    }
  }
}

walkDir(screensDir);
