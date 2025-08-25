Feature: The Internet Guinea Pig Website

  @smoke
  Scenario Outline: Scenario Outline name: As a user, I can log into the secure area

    Given I open the login page
    When I click on "findBookings"
    And I click on "crossButton"
    And I click on "findBookings"
    And I enter "<text>" in "inputfield"
    Then I should see "findBookingheader"
    Then I should see the header "findBookingheader"

    Examples:
      | text     |
      | parthiban |



