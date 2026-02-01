Feature: API Demo calls
  Test real REST API which is ready to handle HTTP requests 24/7 for free. 
  Can be used for your demo projects, testing, learning or even educating someone else. 
  This REST API supports main HTTP methods such as GET, POST, PUT, DELETE and PATCH.

  @get @api
  Scenario: Should be able to GET a list of all objects
    Given I am a user on the REST API Demo Server
    When make a GET call to see all objects
    Then I get a list of 13 objects

  @post @patch @api
  Scenario: Add and update an object to the list using POST and PATCH
    Given I am a user on the REST API Demo Server
    When I create (POST) a new object with my specific details called "TLC Macbook Pro DIL"
    Then the object gets created 
    And I am able to see its details via ID created
    When I update (PATCH) the the name of my newly created object to "TLC Macbook Pro DIL - Updated"
    Then the object's name gets updated


  @post @put @delete @api @test
  Scenario: Update the whole object and delete to the list using PUT and DELETE
    Given I am a user on the REST API Demo Server
    When I create (POST) a new object with my specific details called "TLC Macbook Pro DIL"
    Then the object gets created 
    When I update (PUT) the year to "2026" and colour to "grey"
    Then the whole object is updated 
    And I am able to see its details via ID updated
    When I delete (DELETE) the object using the ID
    Then the whole object is deleted