import { test as base } from '@playwright/test';
import { TodoPage } from './TodoPage';

export const test = base.extend<{ todo: TodoPage }>({
  todo: async ({ page }, use) => {
    const todo = new TodoPage(page);
    await todo.goto();
    await use(todo);
  },
});

export { expect } from '@playwright/test';
