# Quick Start Guide

## 🚀 Getting Started with QA Testing Project

### Prerequisites
- Node.js (v16 or higher)
- Git
- Postman (for API testing)

### Setup (5 minutes)

1. **Navigate to automation testing directory**
   ```bash
   cd automation-testing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Verify setup**
   ```bash
   node verify-setup.js
   ```

### Running Tests

#### Interactive Testing (Recommended for Development)
```bash
npm run cypress:open
```
- Opens Cypress Test Runner
- Click on test files to run them
- View real-time execution
- Debug with browser DevTools

#### Headless Testing (CI/CD)
```bash
# Run all tests
npm run cypress:run

# Run specific test suites
npm run test:smoke
npm run test:regression
npm run test:api
```

#### Generate Reports
```bash
npm run generate:report
```
Report will be available at: `cypress/reports/merged-report/index.html`

### API Testing with Postman

1. **Import Collection**
   - Open Postman
   - Import `api-testing/Petstore_API_Collection.postman_collection.json`

2. **Run Tests**
   - Use Collection Runner
   - Or run individual requests

3. **Command Line (Optional)**
   ```bash
   npm install -g newman
   newman run api-testing/Petstore_API_Collection.postman_collection.json
   ```

### Manual Testing

1. **Test Cases**
   - Open `manual-testing/test-cases.csv` in Excel/Google Sheets
   - Follow test steps and record results

2. **Bug Reports**
   - Use templates in `manual-testing/bug-reports/`
   - Follow the established format

### Project Structure

```
qa-portfolio-project/
├── manual-testing/           # Manual test cases & bug reports
├── automation-testing/       # Cypress automation framework
│   ├── cypress/e2e/         # Test files
│   └── cypress/reports/     # Generated reports
├── api-testing/             # Postman collection & docs
└── README.md               # Detailed documentation
```

### Common Commands

| Command | Purpose |
|---------|---------|
| `npm run cypress:open` | Interactive testing |
| `npm run test:smoke` | Quick smoke tests |
| `npm run test:regression` | Full regression suite |
| `npm run generate:report` | Create HTML reports |
| `node verify-setup.js` | Verify installation |

### Troubleshooting

**Issue**: Tests failing to start
**Solution**: Run `node verify-setup.js` to check setup

**Issue**: Reports not generating
**Solution**: Ensure tests have run at least once

**Issue**: Cypress not opening
**Solution**: Try `npx cypress open` directly

### Next Steps

1. ✅ Setup complete
2. 🧪 Run your first test: `npm run test:smoke`
3. 📊 Generate reports: `npm run generate:report`
4. 🔧 Customize tests for your application
5. 🚀 Set up CI/CD pipeline

### Support

- Check the main `README.md` for detailed documentation
- Review `automation-testing/README.md` for framework details
- Refer to `api-testing/api-test-documentation.md` for API testing guide

**Happy Testing! 🎉**