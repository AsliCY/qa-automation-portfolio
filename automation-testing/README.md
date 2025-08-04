# Automation Testing Suite

## Overview
This directory contains a comprehensive Cypress-based automation testing framework for web application testing. The suite includes smoke tests, regression tests, and API tests with advanced reporting capabilities.

## Framework Architecture

### Directory Structure
```
automation-testing/
├── cypress/
│   ├── e2e/
│   │   ├── smoke/          # Critical functionality tests
│   │   ├── regression/     # Comprehensive test coverage
│   │   └── api/           # API endpoint tests
│   ├── support/
│   │   ├── commands.js     # Custom Cypress commands
│   │   └── e2e.js         # Global configuration
│   ├── fixtures/          # Test data files
│   ├── screenshots/       # Test failure screenshots
│   └── videos/           # Test execution recordings
├── cypress/reports/       # Test reports output
├── node_modules/         # Dependencies
├── package.json          # Project configuration
├── cypress.config.js     # Cypress configuration
└── README.md            # This file
```

## Test Categories

### Smoke Tests (`cypress/e2e/smoke/`)
Critical functionality tests that run quickly to verify basic application health:
- **login.cy.js**: User authentication scenarios
- **registration.cy.js**: User registration workflows

### Regression Tests (`cypress/e2e/regression/`)
Comprehensive tests covering detailed functionality:
- **shopping-cart.cy.js**: E-commerce cart operations
- Additional regression tests for full application coverage

### API Tests (`cypress/e2e/api/`)
Backend API validation tests:
- **petstore-api.cy.js**: Swagger Petstore API tests covering CRUD operations

## Configuration

### Cypress Configuration (`cypress.config.js`)
```javascript
{
  baseUrl: 'https://demowebshop.tricentis.com',
  viewportWidth: 1280,
  viewportHeight: 720,
  defaultCommandTimeout: 10000,
  video: true,
  screenshotOnRunFailure: true
}
```

### Test Tags
Tests are organized using tags for selective execution:
- `@smoke`: Critical functionality tests
- `@regression`: Comprehensive feature tests  
- `@api`: API endpoint tests

## Custom Commands

The framework includes custom Cypress commands for improved reusability:

### Authentication Commands
```javascript
cy.login(email, password)           // User login
cy.register(userData)               // User registration
```

### E-commerce Commands
```javascript
cy.addToCart(productName)           // Add product to cart
cy.clearCart()                      // Empty shopping cart
```

### Utility Commands
```javascript
cy.waitAndClick(selector)           // Wait and click element
cy.generateTestData()               // Generate unique test data
cy.apiRequest(method, url, body)    // API request helper
```

## Test Data Management

### Fixtures (`cypress/fixtures/testData.json`)
Centralized test data management:
```json
{
  "validUser": {
    "firstName": "John",
    "lastName": "Doe", 
    "email": "john.doe@test.com",
    "password": "Password123!"
  },
  "products": [...],
  "apiTestData": {...}
}
```

### Dynamic Data Generation
- Unique timestamps for user creation
- Random data to avoid test conflicts
- Faker.js integration for realistic test data

## Running Tests

### Prerequisites
```bash
# Install dependencies
npm install

# Verify Cypress installation
npx cypress verify
```

### Interactive Mode (Development)
```bash
# Open Cypress Test Runner
npm run cypress:open

# Select and run tests interactively
# View real-time test execution
# Debug failing tests with DevTools
```

### Headless Mode (CI/CD)
```bash
# Run all tests
npm run cypress:run

# Run specific test suites
npm run test:smoke        # Smoke tests only
npm run test:regression   # Regression tests only
npm run test:api         # API tests only

# Run with specific browsers
npm run cypress:run:chrome
npm run cypress:run:firefox
```

### Tag-based Execution
```bash
# Run tests with specific tags
npx cypress run --env grep="@smoke"
npx cypress run --env grep="@regression"
npx cypress run --env grep="@api"
```

## Reporting

### Mochawesome Reports
HTML reports with charts and detailed test results:
```bash
# Generate merged HTML report
npm run generate:report

# Report location: cypress/reports/merged-report/index.html
```

### Allure Reports
Interactive reports with test history and trends:
```bash
# Generate Allure report (requires Allure CLI)
npm run generate:allure

# View report
npx allure serve allure-results
```

### Report Features
- Test execution summary with pass/fail counts
- Test duration and performance metrics
- Screenshots of test failures
- Video recordings of test execution
- Test step details and error messages
- Historical test trends (Allure)

## Best Practices

### Test Structure
```javascript
describe('Feature Name', { tags: '@smoke' }, () => {
  beforeEach(() => {
    // Setup code
  });

  it('should perform expected behavior', () => {
    // Test implementation
    // Assertions
  });

  afterEach(() => {
    // Cleanup code
  });
});
```

### Assertions
```javascript
// Explicit assertions
cy.get('[data-cy=element]').should('be.visible');
cy.get('[data-cy=element]').should('contain.text', 'Expected Text');

// Custom assertions
cy.get('[data-cy=element]').shouldContainText('Expected Text');
```

### Error Handling
```javascript
// Graceful error handling
cy.get('body').then($body => {
  if ($body.find('.error-message').length > 0) {
    // Handle error scenario
  }
});

// Conditional testing
cy.url().then(url => {
  if (url.includes('/dashboard')) {
    // Dashboard-specific tests
  }
});
```

## Debugging

### Test Failures
1. **Screenshots**: Automatic screenshots on failure
2. **Videos**: Full test execution recordings
3. **Console Logs**: Browser console output
4. **Network Traffic**: Request/response inspection

### Development Tips
```javascript
// Debug commands
cy.debug();              // Pause test execution
cy.pause();             // Interactive debugging
cy.log('Debug message'); // Custom log messages

// Element inspection
cy.get('[data-cy=element]').debug();
```

## CI/CD Integration

### GitHub Actions
```yaml
name: E2E Tests
on: [push, pull_request]
jobs:
  cypress-run:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v2
      
      - name: Cypress run
        uses: cypress-io/github-action@v4
        with:
          working-directory: automation-testing
          build: npm ci
          start: npm start
          wait-on: 'http://localhost:3000'
```

### Docker Support
```dockerfile
FROM cypress/included:latest
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["npm", "run", "cypress:run"]
```

## Performance Optimization

### Test Execution Speed
- Parallel test execution
- Selective test running with tags
- Efficient element selection strategies
- Minimal wait times with smart waits

### Resource Management
- Proper test cleanup
- Memory efficient test design
- Optimized viewport settings
- Video recording only on failures (configurable)

## Environment Configuration

### Environment Variables
```bash
# .env file
CYPRESS_BASE_URL=https://staging.example.com
CYPRESS_API_URL=https://api.staging.example.com
CYPRESS_USERNAME=testuser
CYPRESS_PASSWORD=testpass
```

### Multi-environment Support
```javascript
// cypress.config.js
const environments = {
  staging: 'https://staging.example.com',
  production: 'https://example.com'
};

module.exports = defineConfig({
  e2e: {
    baseUrl: environments[process.env.NODE_ENV] || 'https://staging.example.com'
  }
});
```

## Maintenance

### Regular Tasks
- Update dependencies monthly
- Review and update test data
- Clean up obsolete tests
- Monitor test execution performance

### Test Health Monitoring
- Track test flakiness
- Monitor execution time trends
- Review failure patterns
- Update browser versions

## Troubleshooting

### Common Issues
1. **Element not found**: Use proper wait strategies
2. **Test flakiness**: Add appropriate waits and retries
3. **Slow tests**: Optimize selectors and reduce unnecessary waits
4. **Browser crashes**: Check memory usage and viewport settings

### Support Resources
- [Cypress Documentation](https://docs.cypress.io/)
- [Best Practices Guide](https://docs.cypress.io/guides/references/best-practices)
- [Community Discord](https://discord.gg/cypress)

## Contributing

### Adding New Tests
1. Follow the established directory structure
2. Use appropriate test tags
3. Include proper assertions and error handling
4. Update documentation for new features

### Code Standards
- Use meaningful test descriptions
- Follow consistent naming conventions
- Include comments for complex logic
- Maintain test independence