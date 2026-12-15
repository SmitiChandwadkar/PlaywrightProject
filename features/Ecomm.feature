Feature: Ecommerce Validation 

Scenario: Placing the order 
    Given a login to Ecommerce application with "meenaroy@gmail.com" and "Test@123"
    When Add "ZARA COAT 3" to cart 
    Then Verify "ZARA COAT 3" is displayed in the Cart 
    When Enter valid details and Place the order
    Then Verify order in present in the orderhistory 

    