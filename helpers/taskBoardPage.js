export class TaskBoardPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToProject(projectName) {
    await this.page.click(`text="${projectName}"`);
    await this.page.waitForLoadState('networkidle');
  }

  async getTaskColumn(taskName) {
    const taskCard = this.page.locator(`[class*="task"], [class*="card"]`).filter({ hasText: taskName });
    const column = taskCard.locator('xpath=ancestor::*[contains(@class, "column") or contains(@class, "list")]').first();
    const columnTitle = await column.locator('[class*="title"], h2, h3').first().textContent();
    return columnTitle.trim();
  }

  async getTaskTags(taskName) {
    const taskCard = this.page.locator(`[class*="task"], [class*="card"]`).filter({ hasText: taskName });
    const tags = taskCard.locator('[class*="tag"], [class*="badge"], [class*="label"]');
    const tagCount = await tags.count();
    const tagTexts = [];
    for (let i = 0; i < tagCount; i++) {
      const tagText = await tags.nth(i).textContent();
      tagTexts.push(tagText.trim());
    }
    return tagTexts;
  }

  async taskExists(taskName) {
    const taskCount = await this.page.locator(`text="${taskName}"`).count();
    return taskCount > 0;
  }
}
