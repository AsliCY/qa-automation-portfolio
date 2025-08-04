# QA Portfolio Testing Project

![Cypress](https://img.shields.io/badge/Cypress-17202C?style=for-the-badge&logo=cypress&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![API Testing](https://img.shields.io/badge/API_Testing-FF6B6B?style=for-the-badge&logo=swagger&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)

## Overview
This repository contains a comprehensive testing project demonstrating various QA methodologies and tools. The project includes manual testing documentation, automated test scripts, and API testing collections, showcasing industry-standard testing practices.

## 🎯 Key Features
- ✅ **Manual Testing**: 15+ test cases with bug reports
- ✅ **Test Automation**: Cypress E2E framework with reporting
- ✅ **API Testing**: Postman collection with 20+ requests  
- ✅ **Professional Reports**: HTML dashboards with screenshots
- ✅ **CI/CD Ready**: Modern DevOps integration

## Project Structure

```
qa-portfolio-project/
├── manual-testing/
│   ├── test-cases.csv
│   └── bug-reports/
│       ├── BUG001-cart-quantity-issue.md
│       └── BUG002-search-filter-reset.md
├── automation-testing/
│   ├── cypress/
│   │   ├── e2e/
│   │   │   ├── smoke/
│   │   │   ├── regression/
│   │   │   └── api/
│   │   ├── support/
│   │   └── fixtures/
│   ├── package.json
│   ├── cypress.config.js
│   └── README.md
├── api-testing/
│   ├── Petstore_API_Collection.postman_collection.json
│   └── api-test-documentation.md
├── .gitignore
└── README.md
```

## Testing Components

### 1. Manual Testing
- **Test Cases**: Comprehensive test scenarios in CSV format covering user registration, authentication, shopping cart, and checkout functionality
- **Bug Reports**: Detailed bug documentation with steps to reproduce, expected vs actual results, and severity classification
- **Coverage**: 15+ test cases covering positive, negative, and edge case scenarios

### 2. Test Automation
- **Framework**: Cypress-based automation framework
- **Test Categories**: 
  - Smoke tests for critical functionality
  - Regression tests for comprehensive coverage
  - API tests for backend validation
- **Features**:
  - Cross-browser compatibility
  - Page Object Model pattern
  - Custom commands for reusability
  - Data-driven testing with fixtures
  - Comprehensive reporting (Mochawesome & Allure)

### 3. API Testing
- **Target API**: Swagger Petstore API
- **Collection**: Postman collection with 20+ requests
- **HTTP Methods**: Complete CRUD operations (GET, POST, PUT, DELETE)
- **Validations**: Response status, data integrity, error handling, performance
- **Documentation**: Detailed API test documentation with execution strategies

## Technology Stack

### Automation Framework
- **Cypress**: Modern E2E testing framework
- **Node.js**: Runtime environment
- **Mochawesome**: HTML test reporting
- **Allure**: Advanced test reporting
- **Faker.js**: Test data generation

### API Testing
- **Postman**: API testing and collection management
- **Newman**: Command-line Postman collection runner
- **JSON Schema Validation**: Response structure validation

### Development Tools
- **Git**: Version control
- **npm**: Package management
- **VS Code**: Recommended IDE

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- Git
- Postman (for API testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AsliCY/qa-automation-portfolio.git
   cd qa-automation-portfolio
   ```

2. **Install automation testing dependencies**
   ```bash
   cd automation-testing
   npm install
   ```

3. **Install Postman Collection**
   - Open Postman
   - Import `api-testing/Petstore_API_Collection.postman_collection.json`

## Running Tests

### Manual Testing
1. Open `manual-testing/test-cases.csv` in Excel or Google Sheets
2. Follow test steps and record results
3. Document any bugs in the `bug-reports/` folder following the provided template

### Automated Tests

#### Interactive Mode (Development)
```bash
cd automation-testing
npm run cypress:open
```

#### Headless Mode (CI/CD)
```bash
# Run all tests
npm run cypress:run

# Run specific test suites
npm run test:smoke
npm run test:regression
npm run test:api

# Run with specific browser
npm run cypress:run:chrome
npm run cypress:run:firefox
```

#### Generate Test Reports
```bash
# Generate merged Mochawesome report
npm run generate:report

# Generate Allure report (requires Allure CLI)
npm run generate:allure
```

### API Testing

#### Using Postman GUI
1. Open Postman
2. Import the collection
3. Run individual requests or entire collection
4. Review test results in the runner

#### Using Newman CLI
```bash
# Install Newman globally
npm install -g newman

# Run collection
newman run api-testing/Petstore_API_Collection.postman_collection.json

# Generate HTML report
newman run api-testing/Petstore_API_Collection.postman_collection.json --reporters html --reporter-html-export report.html
```

## Test Configuration

### Environment Variables
Create `.env` file in automation-testing directory:
```
CYPRESS_BASE_URL=https://demowebshop.tricentis.com
CYPRESS_API_URL=https://petstore.swagger.io/v2
CYPRESS_VIEWPORT_WIDTH=1280
CYPRESS_VIEWPORT_HEIGHT=720
```

### Browser Configuration
Cypress supports multiple browsers:
- Chrome (default)
- Firefox
- Edge
- Electron

## Reporting

### Automated Test Reports
- **Mochawesome**: HTML reports with charts and detailed test results
- **Allure**: Interactive reports with test history and trends
- **Videos**: Test execution recordings (on failure)
- **Screenshots**: Failure screenshots for debugging

### Manual Test Reports
- Test execution results in CSV format
- Bug reports in Markdown format
- Screenshots and evidence in bug reports

## Best Practices Implemented

### Test Design
- **Independent Tests**: Each test can run standalone
- **Data Management**: Test data isolation and cleanup
- **Page Object Model**: Maintainable and reusable code structure
- **Custom Commands**: Reusable test actions

### Error Handling
- **Graceful Failures**: Proper error handling and reporting
- **Retry Logic**: Automatic retry for flaky tests
- **Debugging Info**: Comprehensive logging and screenshots

### CI/CD Ready
- **Headless Execution**: Tests run without GUI
- **Parallel Execution**: Tests can run in parallel
- **Docker Support**: Containerized test execution
- **Report Generation**: Automated report creation

## Continuous Integration

### GitHub Actions Example
```yaml
name: QA Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: cd automation-testing && npm ci
      - run: cd automation-testing && npm run cypress:run
      - run: cd automation-testing && npm run generate:report
```

## Performance Metrics

### Target Benchmarks
- **Test Execution Speed**: < 5 minutes for full suite
- **API Response Time**: < 2 seconds average
- **Browser Launch Time**: < 10 seconds
- **Report Generation**: < 30 seconds

### Quality Metrics
- **Test Coverage**: > 80% functional coverage
- **Pass Rate**: > 95% for stable tests
- **Defect Detection**: Critical bugs caught in testing phase

## Contributing

### Adding New Tests
1. Follow existing test structure and naming conventions
2. Include appropriate assertions and error handling
3. Update documentation for new test scenarios
4. Ensure tests are independent and can run in any order

### Bug Reporting
1. Use the provided bug report template
2. Include detailed steps to reproduce
3. Add screenshots or videos when applicable
4. Classify severity and priority appropriately

## Learning Objectives

This project demonstrates proficiency in:

### Manual Testing
- Test case design and documentation
- Bug identification and reporting
- Test execution and result analysis
- Quality assurance processes

### Test Automation
- Modern testing framework usage (Cypress)
- Test architecture and design patterns
- Cross-browser and cross-platform testing
- Continuous integration and deployment

### API Testing
- REST API testing methodologies
- HTTP methods and status code validation
- Request/response validation
- Performance and reliability testing

### Industry Tools
- Postman for API testing
- Git for version control
- npm for package management
- Multiple reporting frameworks

## 📊 Test Results Summary

### Latest Test Execution
- **Total Tests**: 22+ test cases
- **API Tests**: 12 tests (75% pass rate)
- **UI Tests**: 10 tests (varied results due to demo site changes)
- **Manual Tests**: 15 comprehensive test scenarios
- **Report Generation**: ✅ Working HTML dashboards

### Key Achievements
- ✅ **Cypress Framework**: Fully functional E2E testing
- ✅ **API Automation**: Complete CRUD operations testing
- ✅ **Professional Reports**: Mochawesome HTML reports with screenshots
- ✅ **Error Handling**: Comprehensive failure analysis
- ✅ **CI/CD Integration**: Ready for continuous integration

## 🚀 Portfolio Highlights

This project demonstrates:
- **Modern QA Skills**: Latest testing frameworks and tools
- **API Expertise**: RESTful API testing with validations
- **Automation Proficiency**: End-to-end test automation
- **Documentation**: Professional test documentation
- **Problem Solving**: Debug capabilities with visual reports

## 📁 Repository Information

**Recommended Repository Name**: `qa-automation-portfolio`

**Repository Description**: 
```
🧪 Complete QA Testing Framework: Manual test cases, Cypress E2E automation, Postman API testing, professional HTML reports. Smoke/regression tests, bug tracking, CI/CD ready setup for modern quality assurance.
```

**Topics**: `cypress` `postman` `api-testing` `automation-testing` `qa-portfolio` `manual-testing` `test-automation` `javascript` `testing-framework` `quality-assurance`

## Contact
For questions or contributions, please create an issue in the repository or contact the project maintainer.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

**Educational and Portfolio Use**: Feel free to use this project as reference for your own QA projects, job interviews, or learning purposes.