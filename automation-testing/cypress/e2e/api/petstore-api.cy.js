/// <reference types="cypress" />

describe('Petstore API Tests', { tags: '@api' }, () => {
  let testPetId;

  beforeEach(() => {
    testPetId = Math.floor(Math.random() * 100000) + 1000;
  });

  context('Pet Management - GET Requests', () => {
    it('should get pet by valid ID', () => {
      // First, create a pet to ensure it exists
      const newPet = {
        id: testPetId,
        category: { id: 1, name: "Dogs" },
        name: "TestDog",
        photoUrls: ["string"],
        tags: [{ id: 1, name: "friendly" }],
        status: "available"
      };

      cy.apiRequest('POST', '/pet', newPet).then((response) => {
        expect(response.status).to.eq(200);
      });

      // Now get the pet
      cy.apiRequest('GET', `/pet/${testPetId}`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('id', testPetId);
        expect(response.body).to.have.property('name', 'TestDog');
        expect(response.body).to.have.property('status', 'available');
      });
    });

    it('should return 404 for non-existent pet ID', () => {
      const nonExistentId = 999999999;
      
      cy.apiRequest('GET', `/pet/${nonExistentId}`).then((response) => {
        expect(response.status).to.eq(404);
        expect(response.body).to.have.property('message', 'Pet not found');
      });
    });

    it('should get pets by status - available', () => {
      cy.request({
        method: 'GET',
        url: 'https://petstore.swagger.io/v2/pet/findByStatus?status=available',
        headers: { 'Content-Type': 'application/json' }
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.be.an('array');
        expect(response.body.length).to.be.greaterThan(0);
        
        // Verify all pets have available status
        response.body.forEach(pet => {
          expect(pet.status).to.eq('available');
        });
      });
    });

    it('should get pets by status - sold', () => {
      cy.request({
        method: 'GET',
        url: 'https://petstore.swagger.io/v2/pet/findByStatus?status=sold',
        headers: { 'Content-Type': 'application/json' }
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.be.an('array');
        
        // Verify all pets have sold status
        response.body.forEach(pet => {
          expect(pet.status).to.eq('sold');
        });
      });
    });
  });

  context('Pet Management - POST Requests', () => {
    it('should create a new pet with valid data', () => {
      const newPet = {
        id: testPetId,
        category: { id: 1, name: "Dogs" },
        name: "TestDog",
        photoUrls: ["https://example.com/photo.jpg"],
        tags: [{ id: 1, name: "friendly" }],
        status: "available"
      };

      cy.apiRequest('POST', '/pet', newPet).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('id', testPetId);
        expect(response.body).to.have.property('name', 'TestDog');
        expect(response.body).to.have.property('status', 'available');
        expect(response.body.category).to.deep.equal({ id: 1, name: "Dogs" });
      });
    });

    it('should create pet with minimal required data', () => {
      const minimalPet = {
        id: testPetId + 1,
        name: "MinimalDog",
        photoUrls: ["string"]
      };

      cy.apiRequest('POST', '/pet', minimalPet).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('id', testPetId + 1);
        expect(response.body).to.have.property('name', 'MinimalDog');
      });
    });
  });

  context('Pet Management - PUT Requests', () => {
    beforeEach(() => {
      // Create a pet first
      const newPet = {
        id: testPetId,
        category: { id: 1, name: "Dogs" },
        name: "TestDog",
        photoUrls: ["string"],
        tags: [{ id: 1, name: "friendly" }],
        status: "available"
      };

      cy.apiRequest('POST', '/pet', newPet);
    });

    it('should update existing pet successfully', () => {
      const updatedPet = {
        id: testPetId,
        category: { id: 1, name: "Dogs" },
        name: "UpdatedTestDog",
        photoUrls: ["string"],
        tags: [{ id: 1, name: "friendly" }],
        status: "sold"
      };

      cy.apiRequest('PUT', '/pet', updatedPet).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('name', 'UpdatedTestDog');
        expect(response.body).to.have.property('status', 'sold');
      });
    });

    it('should update pet status using form data', () => {
      cy.request({
        method: 'POST',
        url: `https://petstore.swagger.io/v2/pet/${testPetId}`,
        form: true,
        body: {
          name: 'UpdatedName',
          status: 'pending'
        }
      }).then((response) => {
        expect(response.status).to.eq(200);
      });
    });
  });

  context('Pet Management - DELETE Requests', () => {
    beforeEach(() => {
      // Create a pet first
      const newPet = {
        id: testPetId,
        category: { id: 1, name: "Dogs" },
        name: "TestDog",
        photoUrls: ["string"],
        tags: [{ id: 1, name: "friendly" }],
        status: "available"
      };

      cy.apiRequest('POST', '/pet', newPet);
    });

    it('should delete existing pet successfully', () => {
      cy.apiRequest('DELETE', `/pet/${testPetId}`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('message', testPetId.toString());
      });

      // Verify pet is deleted
      cy.apiRequest('GET', `/pet/${testPetId}`).then((response) => {
        expect(response.status).to.eq(404);
      });
    });

    it('should return 404 when deleting non-existent pet', () => {
      const nonExistentId = 999999999;
      
      cy.apiRequest('DELETE', `/pet/${nonExistentId}`).then((response) => {
        expect(response.status).to.eq(404);
      });
    });
  });

  context('Data Validation Tests', () => {
    it('should handle invalid JSON in POST request', () => {
      cy.request({
        method: 'POST',
        url: 'https://petstore.swagger.io/v2/pet',
        body: 'invalid json',
        headers: { 'Content-Type': 'application/json' },
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(400);
      });
    });

    it('should validate required fields in pet creation', () => {
      const invalidPet = {
        id: testPetId,
        name: "TestDog"
        // Missing required photoUrls field
      };

      cy.apiRequest('POST', '/pet', invalidPet).then((response) => {
        // API might accept this or return an error - verify the behavior
        expect([200, 400, 422]).to.include(response.status);
      });
    });
  });
});