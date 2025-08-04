# Petstore API Testing Documentation

## Overview
This document provides comprehensive documentation for API testing of the Swagger Petstore API using Postman. The testing suite covers all major HTTP methods (GET, POST, PUT, DELETE) across different API endpoints.

## API Base URL
- **Production**: `https://petstore.swagger.io/v2`
- **Documentation**: `https://petstore.swagger.io/`

## Test Collection Structure

The Postman collection is organized into three main categories:

### 1. Pet Operations
Tests for managing pet data in the store.

#### GET Requests
- **Find Pet by ID (Valid)**: Retrieves pet information using a valid pet ID
- **Find Pet by ID (Invalid)**: Tests error handling for non-existent pet IDs  
- **Find Pets by Status (Available)**: Retrieves all pets with "available" status
- **Find Pets by Status (Sold)**: Retrieves all pets with "sold" status

#### POST Requests
- **Add New Pet (Valid Data)**: Creates a new pet with complete information
- **Add New Pet (Minimal Data)**: Creates a pet with only required fields

#### PUT Requests
- **Update Existing Pet**: Modifies pet information using JSON payload
- **Update Pet with Form Data**: Updates pet using form-encoded data

#### DELETE Requests
- **Remove Pet (Valid ID)**: Deletes an existing pet
- **Remove Pet (Invalid ID)**: Tests deletion of non-existent pet

### 2. Store Operations
Tests for inventory and order management.

#### GET Requests
- **Pet Inventory**: Retrieves store inventory status
- **Order by ID (Valid)**: Gets order information by ID

#### POST Requests
- **Place Order**: Creates a new purchase order

#### DELETE Requests
- **Cancel Order**: Removes an existing order

### 3. User Operations
Tests for user account management.

#### GET Requests
- **User by Username (Valid)**: Retrieves user information
- **User Login**: Authenticates user and creates session

#### POST Requests
- **Create User**: Registers a new user account

#### PUT Requests
- **Update User**: Modifies existing user information

#### DELETE Requests
- **Delete User**: Removes user account

## Test Assertions

Each API test includes comprehensive assertions to validate:

### Response Validation
- **Status Code Verification**: Ensures correct HTTP status codes (200, 404, etc.)
- **Response Time**: Validates API performance (< 2-3 seconds)
- **Content Type**: Verifies correct response format (JSON)

### Data Validation
- **Required Fields**: Confirms presence of mandatory response properties
- **Data Types**: Validates field data types (string, number, array, object)
- **Data Integrity**: Ensures response data matches request data
- **Business Logic**: Verifies correct application behavior

### Error Handling
- **Invalid Input**: Tests API behavior with malformed requests
- **Non-existent Resources**: Validates 404 error responses
- **Boundary Conditions**: Tests edge cases and limits

## Test Data Management

### Collection Variables
The collection uses variables for reusability and maintainability:

```json
{
  "baseUrl": "https://petstore.swagger.io/v2",
  "petId": "12345",
  "orderId": "67890", 
  "username": "testuser123"
}
```

### Dynamic Data Generation
- Pet IDs are generated dynamically to avoid conflicts
- Timestamps are used for unique usernames and emails
- Random data ensures test independence

## Test Execution Strategies

### Sequential Testing
Tests are designed to run independently but can be executed sequentially:
1. Create resources (POST operations)
2. Retrieve and validate (GET operations)  
3. Update resources (PUT operations)
4. Clean up (DELETE operations)

### Parallel Testing
Individual test groups can run in parallel:
- Pet operations
- Store operations  
- User operations

## Expected Results

### Positive Test Cases
- **Status Codes**: 200 (Success), 201 (Created)
- **Response Structure**: Valid JSON with expected properties
- **Data Consistency**: Response data matches request data
- **Performance**: Response times under acceptable thresholds

### Negative Test Cases
- **Status Codes**: 400 (Bad Request), 404 (Not Found), 422 (Unprocessable Entity)
- **Error Messages**: Descriptive error information
- **Input Validation**: Proper handling of invalid data

## Common Test Scenarios

### Pet Management
1. **Create Pet**: Add new pet with complete information
2. **Search Pets**: Find pets by status and ID
3. **Update Pet**: Modify pet details and status
4. **Delete Pet**: Remove pet from system

### Inventory Management  
1. **Check Inventory**: Get current stock levels
2. **Place Order**: Create purchase order
3. **Track Order**: Retrieve order status
4. **Cancel Order**: Remove pending order

### User Management
1. **Register User**: Create new account
2. **User Login**: Authenticate and create session
3. **Update Profile**: Modify user information
4. **Delete Account**: Remove user from system

## Performance Benchmarks

### Response Time Targets
- **GET Requests**: < 2000ms
- **POST Requests**: < 3000ms
- **PUT Requests**: < 2500ms
- **DELETE Requests**: < 2000ms

### Reliability Metrics
- **Success Rate**: > 95% for valid requests
- **Error Rate**: < 5% for system errors
- **Availability**: 99.9% uptime expected

## Error Handling Validation

### HTTP Status Codes
| Code | Scenario | Expected Behavior |
|------|----------|-------------------|
| 200 | Success | Operation completed successfully |
| 400 | Bad Request | Invalid input data |
| 404 | Not Found | Resource doesn't exist |
| 422 | Unprocessable Entity | Validation errors |
| 500 | Server Error | Internal server issues |

### Error Response Format
```json
{
  "code": 404,
  "type": "error", 
  "message": "Pet not found"
}
```

## Test Environment Configuration

### Prerequisites
- Postman application or Newman CLI
- Internet connection for API access
- Valid API endpoints (no authentication required for Petstore)

### Setup Instructions
1. Import the collection file into Postman
2. Verify collection variables are set correctly
3. Run individual tests or entire collection
4. Review test results and assertions

### Collection Execution
```bash
# Using Newman CLI
newman run Petstore_API_Collection.postman_collection.json

# With environment file
newman run Petstore_API_Collection.postman_collection.json -e environment.json

# Generate HTML report
newman run Petstore_API_Collection.postman_collection.json --reporters html
```

## Maintenance and Updates

### Regular Tasks
- Update test data to avoid conflicts
- Review and update assertions based on API changes
- Monitor performance benchmarks
- Validate error handling scenarios

### Version Control
- Collection should be version controlled
- Environment variables should be parameterized
- Test data should be externalized when possible

## Reporting

### Test Results
- Total tests executed
- Pass/fail counts  
- Performance metrics
- Error analysis

### Metrics Tracking
- Response time trends
- Success rate over time
- API availability monitoring
- Error pattern analysis

This documentation serves as a comprehensive guide for understanding, executing, and maintaining the Petstore API test suite.