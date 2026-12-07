// Values below were read from the live site on 2026-12-07: the login page lists
// the accepted usernames and the shared password, and the inventory lists the
// products. Prices are deliberately NOT stored here: tests read them from the UI.

// Public demo credential: saucedemo.com prints this password on its own login page
// for every test user. It is not a secret and gives access to nothing real.
export const PASSWORD = 'secret_sauce';

export const USERS = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
} as const;

export const PRODUCTS = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTShirt: 'Sauce Labs Bolt T-Shirt',
  fleeceJacket: 'Sauce Labs Fleece Jacket',
  onesie: 'Sauce Labs Onesie',
  redTShirt: 'Test.allTheThings() T-Shirt (Red)',
} as const;

// The site does not publish valid-format rules, so these are neutral placeholders.
export const CUSTOMER = {
  firstName: 'Test',
  lastName: 'Customer',
  postalCode: '12345',
} as const;

export const MESSAGES = {
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  loginRequired: "Epic sadface: You can only access '/inventory.html' when you are logged in.",
  firstNameRequired: 'Error: First Name is required',
  lastNameRequired: 'Error: Last Name is required',
  postalCodeRequired: 'Error: Postal Code is required',
  orderComplete: 'Thank you for your order!',
} as const;
