# Playwright Project

This is a Playwright testing project for end-to-end testing.

## Installation

To install dependencies, run:

```bash
npm install
```

This will install Playwright and all required dependencies.

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in UI mode
```bash
npm run test:ui
```

### Run tests in headed mode (browser visible)
```bash
npm run test:headed
```

### Debug tests
```bash
npm run test:debug
```

## Code Generation

Generate tests by recording user interactions:

```bash
npm run codegen
```

Then visit the URL you want to test, and interactions will be recorded as test code.

## View Test Report

After running tests, view the HTML report:

```bash
npm run report
```

## Project Structure

- `tests/` - Contains all test files
- `playwright.config.ts` - Playwright configuration
- `package.json` - Project dependencies and scripts

## Configuration

Edit `playwright.config.ts` to:
- Change the base URL
- Configure different browsers
- Set up web server
- Adjust retry and timeout settings

## Documentation

For more information, visit [Playwright Documentation](https://playwright.dev)
