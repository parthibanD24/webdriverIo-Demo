Feature: User validating the landing page in mobile view

@Mobile_smoke
Scenario: User validates the lower navigation bar within the components are displayed in mobile view
    Given I open the login page 
    When I click on "hamburgerMenu"
    Then I should see 'SignIn_component'
    Then I should see 'Whishlist_component'   
    Then I should see "About_component"
    # And I should see "Places_to_go_component"
    # And I should see "Things_to_do_component"
    # And I should see "WhatsOn_component"
    # And I should see "Plan_your_trip_component"
    # And I should see "Search_component"
    # And I should see 'Profile_icon_component'
    # And I should see 'Cart_icon_component'