import { test, expect } from '../../pages/todo/fixtures';

test.describe('Done (Completed) tab', () => {
  test.beforeEach(async ({ todo }) => {
    await todo.add('Task A', 'Task B');
  });

  test('TC-20 hides new uncompleted tasks', async ({ todo }) => {
    await todo.openTab('Completed');

    await expect(todo.tab('Completed')).toHaveClass(/selected/);
    await expect(todo.items).toHaveCount(0);
  });

  test('TC-21 shows only completed tasks', async ({ todo }) => {
    await todo.complete('Task B');
    await todo.openTab('Completed');

    await expect(todo.titles).toHaveText(['Task B']);
    await expect(todo.checkbox('Task B')).toBeChecked();
  });

  test('TC-22 does not show a task added while on this tab', async ({ todo }) => {
    await todo.openTab('Completed');
    await todo.add('Task C');

    await expect(todo.items).toHaveCount(0);
    await todo.openTab('Active');
    await expect(todo.titles).toHaveText(['Task A', 'Task B', 'Task C']);
  });

  test('TC-23 returns an unchecked task to Active @assumption', async ({ todo }) => {
    await todo.complete('Task A');
    await todo.openTab('Completed');
    // click, not uncheck: the row leaves this view before uncheck() can verify it
    await todo.checkbox('Task A').click();

    await expect(todo.items).toHaveCount(0);
    await todo.openTab('Active');
    await expect(todo.titles).toHaveText(['Task A', 'Task B']);
  });
});
