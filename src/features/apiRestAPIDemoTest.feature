Feature: API Demo calls
  Test real REST API which is ready to handle HTTP requests 24/7 for free. 
  Can be used for your demo projects, testing, learning or even educating someone else. 
  This REST API supports main HTTP methods such as GET, POST, PUT, DELETE and PATCH.

  @get @api
  Scenario: Should be able to GET a list of all objects
    Given I am a user on the REST API Demo Server
    When make a GET call to see all objects
    Then I get a list of 13 objects

  # @POST
  # @API_calls
  # Scenario: Add an object to the list using POST
  #   Given I am a user on the Sauce Demo login page
  #   When I leave the username field empty and enter valid password "secret_sauce"
  #   Then an error message "Epic sadface: Username is required" should be displayed
  # @PUT @API_calls
  # Scenario: Invalid login attempt - password field empty
  #   Given I am a user on the Sauce Demo login page
  #   When I enter valid username "standard_user" and leave the password field empty
  #   Then an error message "Epic sadface: Password is required" should be displayed
  # @PATCH @API_calls
  # Scenario: Invalid login credentials attempt
  #   Given I am a user on the Sauce Demo login page
  #   When I log in with credentials <username>, <password>
  #   Then an error message <message> should be displayed
