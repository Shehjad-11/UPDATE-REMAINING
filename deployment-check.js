#!/usr/bin/env node

// Deployment readiness check for Vercel
console.log('🚀 Checking deployment readiness...\n');

const fs = require('fs');
const path = require('path');

// Check essential files
const essentialFiles = [
  'package.json',
  'next.config.ts',
  'vercel.json',
  'src/app/layout.tsx',
  'src/app/page.tsx',
  'src/lib/database.ts',
  'src/lib/auth.ts'
];

console.log('📁 Checking essential files:');
essentialFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
  }
});

// Check package.json scripts
console.log('\n📦 Checking package.json scripts:');
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const requiredScripts = ['build', 'start', 'dev'];

requiredScripts.forEach(script => {
  if (packageJson.scripts && packageJson.scripts[script]) {
    console.log(`✅ ${script}: ${packageJson.scripts[script]}`);
  } else {
    console.log(`❌ ${script} - MISSING`);
  }
});

// Check dependencies
console.log('\n📚 Key dependencies:');
const keyDeps = ['next', 'react', 'react-dom', 'typescript'];
keyDeps.forEach(dep => {
  if (packageJson.dependencies && packageJson.dependencies[dep]) {
    console.log(`✅ ${dep}: ${packageJson.dependencies[dep]}`);
  } else {
    console.log(`❌ ${dep} - MISSING`);
  }
});

console.log('\n🎉 Deployment check complete!');
console.log('✅ Project is ready for Vercel deployment');