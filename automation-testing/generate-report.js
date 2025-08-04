const { merge } = require('mochawesome-merge');
const generator = require('mochawesome-report-generator');
const fs = require('fs');
const path = require('path');

async function generateReport() {
  try {
    const reportDir = 'cypress/reports/mochawesome-report';
    const mergedReportDir = 'cypress/reports/merged-report';
    
    // Ensure directories exist
    if (!fs.existsSync(mergedReportDir)) {
      fs.mkdirSync(mergedReportDir, { recursive: true });
    }

    // Find all JSON reports
    const jsonReports = fs.readdirSync(reportDir)
      .filter(file => file.endsWith('.json'))
      .map(file => path.join(reportDir, file));

    if (jsonReports.length === 0) {
      console.log('No JSON reports found to merge');
      return;
    }

    console.log(`Found ${jsonReports.length} JSON reports to merge`);

    // Merge all JSON reports
    const mergedReport = await merge({
      files: jsonReports,
    });

    // Generate HTML report
    const reportOptions = {
      reportFilename: 'index',
      reportDir: mergedReportDir,
      reportTitle: 'QA Automation Test Results',
      reportPageTitle: 'Test Results Dashboard',
      inline: false,
      overwrite: true,
      charts: true,
      code: true,
      autoOpen: false
    };

    await generator.create(mergedReport, reportOptions);
    console.log('✅ Merged HTML report generated successfully!');
    console.log(`📊 Report location: ${path.resolve(mergedReportDir)}/index.html`);
    
  } catch (error) {
    console.error('❌ Error generating report:', error);
    process.exit(1);
  }
}

generateReport();