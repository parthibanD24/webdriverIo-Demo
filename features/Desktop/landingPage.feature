Feature: User validating the landing page in desktop view
  @smoke
  Scenario: User validates the lower navigation bar within the components are displayed
    Given I open the login page
    Then I should see "About_component"
    And I should see "Places_to_go_component"
    And I should see "Things_to_do_component"
    And I should see "WhatsOn_component"
    And I should see "Plan_your_trip_component"
    And I should see "Search_component"
    And I should see 'Profile_icon_component'
    And I should see 'Cart_icon_component'

  @smoke
  Scenario Outline: User validating the "findBookings" component in landing page
    Given I open the login page
    When I click on "findBookings"
    And I click on "crossButton"
    And I click on "findBookings"
    And I enter "<text>" in "inputfield"
    Then I should see "findBookingheader"
    Then I should see "findBookingheader" header
    And I should see "findBookingContent"
    And I should see "findBookingEmail" component
    And I should see "cancel_button" component
    And I should see "continue_button" component
    Examples:
      | text  |
      | alula |

  @smoke
  Scenario: User validating the "Contact Us" component in landing page
    Given I open the login page
    When I click on "Contact_Us"
    Then I should see "Contact_Us_header" header
    And I should see "Contact_Us_content"
    And I should see "what you are looking for?" subheader
    When I scroll to "Explore_Alula"
    Then I should see "Explore_Alula" dropdown
    And I should see "Travel_dates" dropdown
    And I should see "Explore_Button" component
    And I should see 'need_help_with_booking?' subheader

  @smoke
  Scenario: User validates language selector in landing page
    Given I open the login page
    When I click on "langSelectorMenu"
    Then I should see below options in "langSelectorMenu_options"
      | English  |
      | Italiano |
      | Français |
      | Deutsch  |
      | العربية  |

  @smoke
  Scenario: User validates about link in landing page
    Given I open the login page
    When I hover to "About_component"
    Then I should see below options in "component_options"
      | About AlUla   |
      | About Khaybar |
      | About Tayma   |
      | Features      |
      | Itineraries   |

  @smoke
  Scenario: User validates about link in landing page
    Given I open the login page
    When I hover to "Places_to_go_component"
    Then I should see below options in "component_options"
      | Iconic Sites        |
      | Areas to Explore    |
      | Near AlUla          |
      | Adventure Operators |

  @smoke
  Scenario: User validates about link in landing page
    Given I open the login page
    When I hover to "Things_to_do_component"
    Then I should see below options in "component_options"
      | Experiences and tours |
      | Food and Drink        |


  @smoke
  Scenario: User validates about link in landing page
    Given I open the login page
    When I hover to "WhatsOn_component"
    Then I should see below options in "component_options"
      | AlUla Moments |
      | Festivals     |
      | Events        |
      | Concerts      |


  @smoke
  Scenario: User validates about link in landing page
    Given I open the login page
    When I hover to "Plan_your_trip_component"
    Then I should see below options in "component_options"
      | Accommodation |
      | How to Book   |
