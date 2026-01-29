# Playwright Loop Technical Evaluation - Data-Driven Test Suite

## 📋 Project Overview

This project implements a **data-driven Playwright test suite** for automating tests on a demo task board application.

## ✨ Key Features

- **Data-Driven Architecture**: All test cases driven from JSON
- **Zero Code Duplication**: Single test handles all 6 cases
- **Scalable Design**: Add tests by updating JSON only
- **Page Object Model**: Clean code organization

## 🚀 Local Setup

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation
```bash
npm install
npx playwright install --with-deps
```

### Run Tests
```bash
npm test                    # Run all tests
npm run test:headed         # See browser
npm run test:ui             # Interactive UI
npm run test:report         # View report
```

## 📊 Test Cases

| ID | Project | Task | Column | Tags |
|----|---------|------|--------|------|
| TC1 | Web Application | Implement user authentication | To Do | Feature, High Priority |
| TC2 | Web Application | Fix navigation bug | To Do | Bug |
| TC3 | Web Application | Design system updates | In Progress | Design |
| TC4 | Mobile Application | Push notification system | To Do | Feature |
| TC5 | Mobile Application | Offline mode | In Progress | Feature, High Priority |
| TC6 | Mobile Application | App icon design | Done | Design |

## 🎯 Data-Driven Benefits

1. **No Code Duplication** - One test logic for all cases
2. **Easy Scalability** - Add tests via JSON
3. **Maintainability** - Single source of truth
4. **Readability** - Separated data and logic

## 📂 Project Structure
```
├── tests/
│   └── taskBoard.spec.js      # Main test suite
├── helpers/
│   ├── loginHelper.js         # Login utility
│   └── taskBoardPage.js       # Page object
├── testData.json              # Test data
├── playwright.config.js       # Configuration
└── .github/workflows/         # CI/CD
    └── playwright.yml
```

## 🔧 CI/CD

Tests run automatically on GitHub Actions when you push code.

## 👤 Author

Loop Technical Evaluation 2025
