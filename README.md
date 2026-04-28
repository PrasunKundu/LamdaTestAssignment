# Playwright Amazon Test Automation

This project contains automated test cases for shopping scenarios on Amazon.com using Playwright, a modern end-to-end testing framework.

## Project Structure

```
d:\LamdaTest Assignment\
├── tests/
│   ├── iPhone.spec.js          # Test Case 1: Search iPhone, add to cart, print price
│   ├── galaxy.spec.js          # Test Case 2: Search Galaxy device, add to cart, print price
├── playwright.config.js         # Playwright configuration with parallel execution
├── package.json                 # Project dependencies and scripts
└── README.md                    # This file
```

## Test Cases

### Test Case 1: iPhone Search (tests/iPhone.spec.js)
- Navigate to Amazon.com
- Search for "iPhone"
- Add the first iPhone found to cart
- Print the device price to the console

### Test Case 2: Galaxy Device Search (tests/galaxy.spec.js)
- Navigate to Amazon.com
- Search for "Galaxy device"
- Add the first Galaxy device found to cart
- Print the device price to the console

## Parallel Execution Configuration

Both test cases are configured to run in parallel using Playwright's `fullyParallel: true` setting in `playwright.config.js`. This means:
- Test Case 1 and Test Case 2 will execute simultaneously
- Each test runs in its own isolated browser context
- Tests can run concurrently without interfering with each other
- Execution time is optimized

## Installation

```bash
npm install
```

This will install the Playwright framework (@playwright/test).

## Running Tests

### Run all tests (parallel execution)
```bash
npm test
```

### Run tests with browser visible (headed mode)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run a specific test file
```bash
npx playwright test tests/iPhone.spec.js
```

## Console Output

Test Case 1: Starting - Navigating to Amazon.in
Search results loaded, clicking first product...
Product page loaded...
Color variant selected
✅ iPhone 17 Pro 256GB Price: ₹1,34,900
Adding iPhone 17 Pro to cart...
✅ iPhone 17 Pro 256GB added to cart successfully!
Test Case 1: Completed

Test Case 2: Starting - Navigating to Amazon.in
Search results loaded, clicking first product...
Product page loaded...
Color variant selected
✅ Samsung Galaxy S26 256GB Price: ₹75,725
Adding Samsung Galaxy S26 to cart...
✅ Samsung Galaxy S26 256GB added to cart successfully!
Test Case 2: Completed
```

## Browser Support

By default, tests run on Chromium. To modify this, edit the `projects` section in `playwright.config.js` to include:
- Firefox
- WebKit (Safari)
- Mobile browsers

## Test Reports

After running tests, an HTML report is generated. Open it with:
```bash
npx playwright show-report
```

## Notes

- Tests use selectors optimized for Amazon's current website structure
- If Amazon updates their DOM, selectors may need adjustment
- Network timeouts are set to handle page loading delays
- Each test is isolated and can run independently or in parallel
- Cart operations may vary based on user account status and region

## Troubleshooting

If tests fail:
1. Verify you have an active internet connection
2. Check if Amazon.com is accessible
3. Ensure Amazon hasn't changed their website structure
4. Try running in headed mode to see what's happening: `npm run test:headed`
5. Review the HTML test report for detailed failure information

## License

ISC
