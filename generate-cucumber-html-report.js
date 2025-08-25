const reporter = require('cucumber-html-reporter');

const options = {
  theme: 'bootstrap',
  jsonFile: './allure-results/the-internet-guinea-pig-website_17561040661054893.json',
  output: './html-report/cucumber_report.html',
  reportSuiteAsScenarios: true,
  launchReport: true,
  metadata: {
    "Browser": "Chrome",
    "Platform": "Windows",
    "Executed": "Local"
  }
};

reporter.generate(options);
