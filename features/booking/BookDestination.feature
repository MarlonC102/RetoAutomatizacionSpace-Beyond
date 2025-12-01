Feature: Booking a destination
  As a user
  I want to book a destination
  So that I can confirm my trip

  @e2e
  Scenario Outline: Book destination successfully
    Given the user opens the application
    When the user applies trip filters departing "<departing>" returning "<returning>" with <adults> adults and <children> children and price between <minPrice> and <maxPrice>
    And the user selects destination "<destination>"
    And the user completes checkout with full name "<fullName>" email "<email>" ssn "<ssn>" phone "<phone>" promo "<promoCode>" and document "<document>"
    Then the user should see "<confirmation>"

    Examples:
      | departing | returning | adults | children | minPrice | maxPrice | destination           | fullName        | email                | ssn           | phone         | promoCode | document           | confirmation       |
      | +10d      | +18d      | 2      | 1        | 2000     | 12000    | Tongli                | Marlon QA       | marlon@test.com      | 123-45-6789   | +17870001234  | PROMO20   | sample-upload.txt  | Destination Booked |
      | +5d       | +9d       | 1      | 0        | 100      | 1800     | Madan                 | Ana Perez       | ana@test.com         | 987-65-4321   | +17870004567  |           | sample-upload.txt  | Destination Booked |
      | +12d      | +20d      | 3      | 2        | 500      | 1800     | Shenji                | Carlos Ruiz     | carlos@test.com      | 111-22-3333   | +17870007890  | PROMO20   | sample-upload.txt  | Destination Booked |
      | +15d      | +22d      | 4      | 4        | 100      | 1800     | Flagstaff             | Luisa Gomez     | luisa@test.com       | 222-33-4444   | +17870009999  |           | sample-upload.txt  | Destination Booked |
      | +8d       | +14d      | 2      | 1        | 100      | 1800     | Sant Cugat Del Valles | Jorge QA        | jorge@test.com       | 333-44-5555   | +17870001111  | PROMO20   | sample-upload.txt  | Destination Booked |
      | +3d       | +6d       | 1      | 1        | 100      | 1800     | Shaheying             | Maria Lopez     | maria@test.com       | 444-55-6666   | +17870002222  |           | sample-upload.txt  | Destination Booked |