Feature: End to End Ecommerce validation

@Regression
Scenario: Ecommerce products delivery
Given I am on Ecommerce Page
When I login to the application
And I add items to Cart and checkout
And validate the total price limit
Then select the country submit and verify Thank You

@Smoke
Scenario Outline: Ecommerce products delivery cucumber driven
Given I am on Ecommerce Page
When I login to the application portal
| username           | password |
| rahulshettyacademy | Learning@830$3mK2 |
And I add items to Cart and checkout
And validate the total price limit
Then select the country submit and verify Thank You