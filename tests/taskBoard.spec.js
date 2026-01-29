import { test, expect } from '@playwright/test';
import { LoginHelper } from '../helpers/loginHelper.js';
import { TaskBoardPage } from '../helpers/taskBoardPage.js';
import testData from '../testData.json' assert { type: 'json' };

test.describe('Task Board Verification - Data Driven Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    const loginHelper = new LoginHelper(page);
    await loginHelper.login();
  });

  for (const testCase of testData.testCases) {
    test(`${testCase.id}: ${testCase.description}`, async ({ page }) => {
      const taskBoard = new TaskBoardPage(page);
      
      await taskBoard.navigateToProject(testCase.project);
      
      const taskExists = await taskBoard.taskExists(testCase.taskName);
      expect(taskExists, `Task "${testCase.taskName}" should exist`).toBeTruthy();
      
      const actualColumn = await taskBoard.getTaskColumn(testCase.taskName);
      expect(actualColumn, `Task should be in "${testCase.expectedColumn}" column`).toBe(testCase.expectedColumn);
      
      const actualTags = await taskBoard.getTaskTags(testCase.taskName);
      
      for (const expectedTag of testCase.expectedTags) {
        expect(actualTags, `Task should have "${expectedTag}" tag`).toContain(expectedTag);
      }
      
      expect(actualTags.length, `Task should have exactly ${testCase.expectedTags.length} tag(s)`).toBe(testCase.expectedTags.length);
    });
  }
});
