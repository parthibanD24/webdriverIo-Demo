// Desktop browser capabilities
const desktop = [
  {
    browserName: 'Chrome',
    'bstack:options': {
      browserVersion: 'latest',
      os: 'Windows',
      osVersion: '11',
      projectName: 'RCU UI Automation',
      buildName: 'Build ' + new Date().toISOString(),
      debug: true,
      networkLogs: true,
  seleniumVersion: '4.0.0'
    }
  },
  // {
  //   browserName: 'Edge',
  //   'bstack:options': {
  //     browserVersion: 'latest',
  //     os: 'Windows',
  //     osVersion: '11',
  //     projectName: 'RCU UI Automation',
  //     buildName: 'Build ' + new Date().toISOString(),
  //     debug: true,
  //     networkLogs: true,
  //     seleniumVersion: '4.0.0'
  //   }
  // }
];

// Mobile browser capabilities (Android Chrome)
const mobileBrowser = [
  {
    browserName: 'Chrome',
    'bstack:options': {
      deviceName: 'Samsung Galaxy S23', // You can change to any supported device
      osVersion: '13.0',
      realMobile: true,
      projectName: 'RCU UI Automation',
      buildName: 'Build ' + new Date().toISOString(),
      debug: true,
      networkLogs: true,
  seleniumVersion: '4.0.0'
    }
  }
];
const urls = require('./env');
exports.config = {
  runner: 'local',
  user: 'bhuvaneshwarivaj_zrh3XF',
  key: 'tsXQTRxnbzEtxEb89Wh4',
    specs: [
      './features/**/*.feature'
    ],
  capabilities: process.env.PLATFORM === 'mobile' ? [...mobileBrowser] : [...desktop],
  // Patterns to exclude.
  exclude: [
    // 'path/to/excluded/files'
  ],
  //
  // ============
  // Capabilities
  // ============
  // Define your capabilities here. WebdriverIO can run multiple capabilities at the same
  // time. Depending on the number of capabilities, WebdriverIO launches several test
  // sessions. Within your capabilities you can overwrite the spec and exclude options in
  // order to group specific specs to a specific capability.
  //
  // First, you can define how many instances should be started at the same time. Let's
  // say you have 3 different capabilities (Chrome, Firefox, and Safari) and you have
  // set maxInstances to 1; wdio will spawn 3 processes. Therefore, if you have 10 spec
  // files and you set maxInstances to 10, all spec files will get tested at the same time
  // and 30 processes will get spawned. The property handles how many capabilities
  // from the same test should run tests.
  //
  maxInstances: 1,
  //
  // If you have trouble getting all important capabilities together, check out the
  // Sauce Labs platform configurator - a great tool to configure your capabilities:
  // https://saucelabs.com/platform/platform-configurator
  //
  // ...existing code...
  // Ensure each scenario runs in a new BrowserStack session
  restartSession: true,
    onComplete: function() {
      // Clean html-report directory before generating new reports
      const fs = require('fs');
      const path = require('path');
      const reporter = require('cucumber-html-reporter');
      const jsonDir = path.join(__dirname, 'cucumber-json');
      const outputDir = path.join(__dirname, 'html-report');
      if (fs.existsSync(outputDir)) {
        fs.readdirSync(outputDir).forEach(file => {
          const curPath = path.join(outputDir, file);
          if (fs.lstatSync(curPath).isDirectory()) {
            fs.rmSync(curPath, { recursive: true, force: true });
          } else {
            fs.unlinkSync(curPath);
          }
        });
      } else {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const files = fs.readdirSync(jsonDir).filter(f => f.endsWith('.json'));
      if (files.length === 0) {
        console.error('No Cucumber JSON files found in', jsonDir);
        return;
      }
      // Group JSON results by browser and generate a separate HTML report for each browser
      let browserGroups = {};
      files.forEach(file => {
        const jsonPath = path.join(jsonDir, file);
        const jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
        if (Array.isArray(jsonData)) {
          jsonData.forEach(feature => {
            const browserName = feature.metadata && feature.metadata.browser && feature.metadata.browser.name ? feature.metadata.browser.name.toLowerCase() : 'browser';
            if (!browserGroups[browserName]) browserGroups[browserName] = [];
            browserGroups[browserName].push(feature);
          });
        }
      });
      Object.keys(browserGroups).forEach(browserName => {
        const browserJsonPath = path.join(jsonDir, `merged-cucumber-${browserName}.json`);
        fs.writeFileSync(browserJsonPath, JSON.stringify(browserGroups[browserName], null, 2));
        const browserOutputFile = path.join(outputDir, `cucumber_report_${browserName}_${timestamp}.html`);
        const browserOptions = {
          theme: 'bootstrap',
          jsonFile: browserJsonPath,
          output: browserOutputFile,
          reportSuiteAsScenarios: true,
          launchReport: false,
        };
        reporter.generate(browserOptions);
        console.log(`Cucumber HTML report generated for ${browserName}: ${browserOutputFile}`);
      });
    },
  reporters: [
    'spec',
    [
      'cucumberjs-json',
      {
        jsonFolder: './cucumber-json',
        language: 'en',
        fileName: 'result-[cid].json'
      }
    ]
  ],
  //
  // ===================
  // Test Configurations
  // ===================
  // Define all options that are relevant for the WebdriverIO instance here
  //
  // Level of logging verbosity: trace | debug | info | warn | error | silent
  logLevel: 'silent',
  //
  // Set specific log levels per logger
  // loggers:
  // - webdriver, webdriverio
  // - @wdio/browserstack-service, @wdio/lighthouse-service, @wdio/sauce-service
  // - @wdio/mocha-framework, @wdio/jasmine-framework
  // - @wdio/local-runner
  // - @wdio/sumologic-reporter
  // - @wdio/cli, @wdio/config, @wdio/utils
  // Level of logging verbosity: trace | debug | info | warn | error | silent
  // logLevels: {
  //     webdriver: 'info',
  //     '@wdio/appium-service': 'info'
  // },
  //
  // If you only want to run your tests until a specific amount of tests have failed use
  // bail (default is 0 - don't bail, run all tests).
  bail: 0,
  //
  // Set a base URL in order to shorten url command calls. If your `url` parameter starts
  // with `/`, the base url gets prepended, not including the path portion of your baseUrl.
  // If your `url` parameter starts without a scheme or `/` (like `some/path`), the base url
  // gets prepended directly.
  baseUrl: urls[process.env.ENV || 'qa'],
  //
  // Default timeout for all waitFor* commands.
  waitforTimeout: 7000,

  //
  // Default timeout in milliseconds for request
  // if browser driver or grid doesn't send response
  connectionRetryTimeout: 180000,
  //
  // Default request retries count
  connectionRetryCount: 5,
  //
  // Test runner services
  // Services take over a specific job you don't want to take care of. They enhance
  // your test setup with almost no effort. Unlike plugins, they don't add new
  // commands. Instead, they hook themselves up into the test process.
  services: ['browserstack'],
  //
  // Framework you want to run your specs with.
  // The following are supported: Mocha, Jasmine, and Cucumber
  // see also: https://webdriver.io/docs/frameworks
  //
  // Make sure you have the wdio adapter package for the specific framework installed
  // before running any tests.
  framework: 'cucumber',

  //
  // The number of times to retry the entire specfile when it fails as a whole
  // specFileRetries: 1,
  //
  // Delay in seconds between the spec file retry attempts
  // specFileRetriesDelay: 0,
  //
  // Whether or not retried spec files should be retried immediately or deferred to the end of the queue
  // specFileRetriesDeferred: false,
  //
  // Test reporter for stdout.
  // The only one supported by default is 'dot'
  // see also: https://webdriver.io/docs/dot-reporter
  afterStep: async function (step, context, { error }) {
    if (error) {
      const screenshot = await browser.takeScreenshot();
      if (context && typeof context.attach === 'function') {
        await context.attach(screenshot, 'image/png');
      }
    }
  },

  // If you are using Cucumber you need to specify the location of your step definitions.
  cucumberOpts: {
    // <string[]> (file/dir) require files before executing features
    require: [
      './stepsdefinition/given.step.js',
      './stepsdefinition/when.step.js',
      './stepsdefinition/then.step.js'
    ],

    format: ['pretty'],
    // <boolean> show full backtrace for errors
    backtrace: false,
    // <string[]> ("extension:module") require files with the given EXTENSION after requiring MODULE (repeatable)
    requireModule: [],
    // <boolean> invoke formatters without executing steps
    dryRun: false,
    // <boolean> abort the run on first failure
    failFast: false,
    // <string[]> Only execute the scenarios with name matching the expression (repeatable).
    name: [],
    // <boolean> hide step definition snippets for pending steps
    snippets: true,
    // <boolean> hide source uris
    source: true,
    // <boolean> fail if there are any undefined or pending steps
    strict: false,
  // <string> (expression) only execute the features or scenarios with tags matching the expression
  tagExpression: process.env.TAG || '',
    // <number> timeout for step definitions
    timeout: 60000,
    // <boolean> Enable this config to treat undefined definitions as warnings.
    ignoreUndefinedDefinitions: false
  },


  //
  // =====
  // Hooks
  // =====
  // WebdriverIO provides several hooks you can use to interfere with the test process in order to enhance
  // it and to build services around it. You can either apply a single function or an array of
  // methods to it. If one of them returns with a promise, WebdriverIO will wait until that promise got
  // resolved to continue.
  /**
   * Gets executed once before all workers get launched.
   * @param {object} config wdio configuration object
   * @param {Array.<Object>} capabilities list of capabilities details
   */
  onPrepare: function (config, capabilities) {
    // Clean cucumber-json directory before each run
    const fs = require('fs');
    const path = require('path');
    const jsonDir = path.join(__dirname, 'cucumber-json');
    if (fs.existsSync(jsonDir)) {
      fs.readdirSync(jsonDir).forEach(file => {
        const curPath = path.join(jsonDir, file);
        if (fs.lstatSync(curPath).isDirectory()) {
          fs.rmSync(curPath, { recursive: true, force: true });
        } else {
          fs.unlinkSync(curPath);
        }
      });
    } else {
      fs.mkdirSync(jsonDir, { recursive: true });
    }
  },
  /**
   * Gets executed before a worker process is spawned and can be used to initialize specific service
   * for that worker as well as modify runtime environments in an async fashion.
   * @param  {string} cid      capability id (e.g 0-0)
   * @param  {object} caps     object containing capabilities for session that will be spawn in the worker
   * @param  {object} specs    specs to be run in the worker process
   * @param  {object} args     object that will be merged with the main configuration once worker is initialized
   * @param  {object} execArgv list of string arguments passed to the worker process
   */
  // onWorkerStart: function (cid, caps, specs, args, execArgv) {
  // },
  /**
   * Gets executed just after a worker process has exited.
   * @param  {string} cid      capability id (e.g 0-0)
   * @param  {number} exitCode 0 - success, 1 - fail
   * @param  {object} specs    specs to be run in the worker process
   * @param  {number} retries  number of retries used
   */
  // onWorkerEnd: function (cid, exitCode, specs, retries) {
  // },
  /**
   * Gets executed just before initialising the webdriver session and test framework. It allows you
   * to manipulate configurations depending on the capability or spec.
   * @param {object} config wdio configuration object
   * @param {Array.<Object>} capabilities list of capabilities details
   * @param {Array.<String>} specs List of spec file paths that are to be run
   * @param {string} cid worker id (e.g. 0-0)
   */
  // beforeSession: function (config, capabilities, specs, cid) {
  // },
  /**
   * Gets executed before test execution begins. At this point you can access to all global
   * variables like `browser`. It is the perfect place to define custom commands.
   * @param {Array.<Object>} capabilities list of capabilities details
   * @param {Array.<String>} specs        List of spec file paths that are to be run
   * @param {object}         browser      instance of created browser/device session
   */
  // before: function (capabilities, specs) {
  // },
  /**
   * Runs before a WebdriverIO command gets executed.
   * @param {string} commandName hook command name
   * @param {Array} args arguments that command would receive
   */
  // beforeCommand: function (commandName, args) {
  // },
  /**
   * Cucumber Hooks
   *
   * Runs before a Cucumber Feature.
   * @param {string}                   uri      path to feature file
   * @param {GherkinDocument.IFeature} feature  Cucumber feature object
   */
  // beforeFeature: function (uri, feature) {
  // },
  /**
   *
   * Runs before a Cucumber Scenario.
   * @param {ITestCaseHookParameter} world    world object containing information on pickle and test step
   * @param {object}                 context  Cucumber World object
   */
  // beforeScenario: function (world, context) {
  // },
  /**
   *
   * Runs before a Cucumber Step.
   * @param {Pickle.IPickleStep} step     step data
   * @param {IPickle}            scenario scenario pickle
   * @param {object}             context  Cucumber World object
   */
  // beforeStep: function (step, scenario, context) {
  // },
  /**
   *
   * Runs after a Cucumber Step.
   * @param {Pickle.IPickleStep} step             step data
   * @param {IPickle}            scenario         scenario pickle
   * @param {object}             result           results object containing scenario results
   * @param {boolean}            result.passed    true if scenario has passed
   * @param {string}             result.error     error stack if scenario failed
   * @param {number}             result.duration  duration of scenario in milliseconds
   * @param {object}             context          Cucumber World object
   */
  // afterStep: function (step, scenario, result, context) {
  // },
  /**
   *
   * Runs after a Cucumber Scenario.
   * @param {ITestCaseHookParameter} world            world object containing information on pickle and test step
   * @param {object}                 result           results object containing scenario results
   * @param {boolean}                result.passed    true if scenario has passed
   * @param {string}                 result.error     error stack if scenario failed
   * @param {number}                 result.duration  duration of scenario in milliseconds
   * @param {object}                 context          Cucumber World object
   */
  // afterScenario: function (world, result, context) {
  // },
  /**
   *
   * Runs after a Cucumber Feature.
   * @param {string}                   uri      path to feature file
   * @param {GherkinDocument.IFeature} feature  Cucumber feature object
   */
  // afterFeature: function (uri, feature) {
  // },

  /**
   * Runs after a WebdriverIO command gets executed
   * @param {string} commandName hook command name
   * @param {Array} args arguments that command would receive
   * @param {number} result 0 - command success, 1 - command error
   * @param {object} error error object if any
   */
  // afterCommand: function (commandName, args, result, error) {
  // },
  /**
   * Gets executed after all tests are done. You still have access to all global variables from
   * the test.
   * @param {number} result 0 - test pass, 1 - test fail
   * @param {Array.<Object>} capabilities list of capabilities details
   * @param {Array.<String>} specs List of spec file paths that ran
   */
  // after: function (result, capabilities, specs) {
  //   const { exec } = require('child_process');
  //   exec('node generate-cucumber-html-report.js', (err) => {
  //     if (!err) {
  //       exec('start html-report/cucumber_report.html');
  //     }
  //   });
  // },
  /**
   * Gets executed right after terminating the webdriver session.
   * @param {object} config wdio configuration object
   * @param {Array.<Object>} capabilities list of capabilities details
   * @param {Array.<String>} specs List of spec file paths that ran
   */
  // afterSession: function (config, capabilities, specs) {
  // },
  /**
   * Gets executed after all workers got shut down and the process is about to exit. An error
   * thrown in the onComplete hook will result in the test run failing.
   * @param {object} exitCode 0 - success, 1 - fail
   * @param {object} config wdio configuration object
   * @param {Array.<Object>} capabilities list of capabilities details
   * @param {<Object>} results object containing test results
   */
  // onComplete: function(exitCode, config, capabilities, results) {
  // },
  /**
  * Gets executed when a refresh happens.
  * @param {string} oldSessionId session ID of the old session
  * @param {string} newSessionId session ID of the new session
  */
  // onReload: function(oldSessionId, newSessionId) {
  // }
  /**
  * Hook that gets executed before a WebdriverIO assertion happens.
  * @param {object} params information about the assertion to be executed
  */
  // beforeAssertion: function(params) {
  // }
  /**
  * Hook that gets executed after a WebdriverIO assertion happened.
  * @param {object} params information about the assertion that was executed, including its results
  */
  // afterAssertion: function(params) {
  // }
}
