
const fs = require('fs');
const path = require('path');
const reporter = require('cucumber-html-reporter');

const jsonDir = path.join(__dirname, 'cucumber-json');
const outputDir = path.join(__dirname, 'html-report');

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const files = fs.readdirSync(jsonDir).filter(f => f.endsWith('.json'));
if (files.length === 0) {
  console.error('No Cucumber JSON files found in', jsonDir);
  process.exit(1);
}

files.forEach(file => {
  const jsonPath = path.join(jsonDir, file);
  const jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
  if (!Array.isArray(jsonData) || !jsonData[0] || !jsonData[0].metadata || !jsonData[0].metadata.browser) {
    console.warn(`Skipping ${file}: missing browser metadata.`);
    return;
  }
  const browserName = jsonData[0].metadata.browser.name || 'browser';
  const outputFile = path.join(outputDir, `cucumber_report_${browserName.toLowerCase()}.html`);
  const options = {
    theme: 'bootstrap',
    jsonFile: jsonPath,
    output: outputFile,
    reportSuiteAsScenarios: true,
    launchReport: false,
  };
  reporter.generate(options);
  console.log(`Cucumber HTML report generated for ${browserName}: ${outputFile}`);
});
