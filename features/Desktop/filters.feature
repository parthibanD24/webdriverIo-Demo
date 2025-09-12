Feature: User validating exploring dropdown on home page in desktop view

    @smoke
    Scenario: User validates the dropdowns in landing page
        Given I open the login page
        When I scroll to "Explore_Alula"
        Then I should see "Explore_Alula" dropdown
        And I should see "Travel_dates" dropdown
        And I should see "Explore_Button" component

    @smoke
    Scenario: User validates explore alula dropdown in landing page
        Given I open the login page
        When I scroll to "Explore_Alula"
        And I open "Explore_Alula_dropdown" dropdown
        Then I should see below options in "dropdown_options"
            | Show me everything   |
            | History and Heritage |
            | Events               |
            | Concerts             |
            | Wellness             |
            | Arts and Culture     |
            | Nature and Outdoors  |
            | Adventure            |
            | Culinary Experiences |

    @smoke
    Scenario: User selects History and Heritage with flexible travel date
        Given I open the login page
        When I scroll to "Explore_Alula"
        And I open "Explore_Alula_dropdown" dropdown
        And I select "History and Heritage"
        Then I should see "Explore_Button" component
        When I click on "Explore_Button"

    @smoke
    Scenario: User selects events with flexible travel date
        Given I open the login page
        When I scroll to "Explore_Alula"
        And I open "Explore_Alula_dropdown" dropdown
        And I select "Events"
        Then I should see "Explore_Button" component
        When I click on "Explore_Button"

    @smoke
    Scenario: User selects concerts with flexible travel date
        Given I open the login page
        When I scroll to "Explore_Alula"
        And I open "Explore_Alula_dropdown" dropdown
        And I select "Concerts"
        Then I should see "Explore_Button" component
        When I click on "Explore_Button"

    @smoke
    Scenario: User selects wellness with flexible travel date
        Given I open the login page
        When I scroll to "Explore_Alula"
        And I open "Explore_Alula_dropdown" dropdown
        And I select "Wellness"
        Then I should see "Explore_Button" component
        When I click on "Explore_Button"

    @smoke
    Scenario: User selects arts and culture with flexible travel date
        Given I open the login page
        When I scroll to "Explore_Alula"
        And I open "Explore_Alula_dropdown" dropdown
        And I select "Arts and Culture"
        Then I should see "Explore_Button" component
        When I click on "Explore_Button"


    @smoke
    Scenario: User selects nature and outdoors with flexible travel date
        Given I open the login page
        When I scroll to "Explore_Alula"
        And I open "Explore_Alula_dropdown" dropdown
        And I select "Nature and Outdoors"
        Then I should see "Explore_Button" component
        When I click on "Explore_Button"

    @smoke
    Scenario: User selects adventure with flexible travel date
        Given I open the login page
        When I scroll to "Explore_Alula"
        And I open "Explore_Alula_dropdown" dropdown
        And I select "Adventure"
        Then I should see "Explore_Button" component
        When I click on "Explore_Button"

    @smoke
    Scenario: User selects culinary experiences with flexible travel date
        Given I open the login page
        When I scroll to "Explore_Alula"
        And I open "Explore_Alula_dropdown" dropdown
        And I select "Culinary Experiences"
        Then I should see "Explore_Button" component
        When I click on "Explore_Button"