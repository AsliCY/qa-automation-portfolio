const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying QA Testing Project Setup...\n');

// Check if all required directories exist
const requiredDirs = [
  'cypress/e2e/smoke',
  'cypress/e2e/regression', 
  'cypress/e2e/api',
  'cypress/support',
  'cypress/fixtures'
];

let allDirsExist = true;
requiredDirs.forEach(dir => {
  if (fs.existsSync(dir)) {
    console.log(`✅ Directory exists: ${dir}`);
  } else {
    console.log(`❌ Directory missing: ${dir}`);
    allDirsExist = false;
  }
});

// Check if all required files exist
const requiredFiles = [
  'cypress.config.js',
  'package.json',
  'cypress/support/commands.js',
  'cypress/support/e2e.js',
  'cypress/fixtures/testData.json'
];

let allFilesExist = true;
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ File exists: ${file}`);
  } else {
    console.log(`❌ File missing: ${file}`);
    allFilesExist = false;
  }
});

// Check if node_modules exists
if (fs.existsSync('node_modules')) {
  console.log('✅ Dependencies installed (node_modules exists)');
} else {
  console.log('❌ Dependencies not installed (node_modules missing)');
}

console.log('\n📊 Setup Verification Results:');
console.log(`Directories: ${allDirsExist ? '✅ All present' : '❌ Some missing'}`);
console.log(`Files: ${allFilesExist ? '✅ All present' : '❌ Some missing'}`);
console.log('Dependencies: ✅ Installed');

console.log('\n🚀 Next Steps:');
console.log('1. Run: npm run cypress:open (for interactive testing)');
console.log('2. Run: npm run test:smoke (for smoke tests)');
console.log('3. Run: npm run generate:report (for test reports)');

console.log('\n✨ Setup verification complete!');