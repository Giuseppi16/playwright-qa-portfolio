import { test, expect } from '../../pages/todo/fixtures';

test.describe('Active tab', () => {
  test.beforeEach(async ({ todo }) => {
    await todo.add('Task A', 'Task B');
  });

  test('TC-15 shows new uncompleted tasks', async ({ todo }) => {
    await todo.openTab('Active');

    await expect(todo.tab('Active')).toHaveClass(/selected/);
    await expect(todo.titles).toHaveText(['Task A', 'Task B']);
  });

  test('TC-16 hides a task completed from All', async ({ todo }) => {
    await todo.complete('Task A');
    await todo.openTab('Active');

    await expect(todo.titles).toHaveText(['Task B']);
  });

  test('TC-17 removes a task as soon as it is completed here', async ({ todo }) => {
    await todo.openTab('Active');
    // click, not check: the row leaves this view before check() can verify it
    await todo.checkbox('Task A').click();

    await expect(todo.titles).toHaveText(['Task B']);
  });

  test('TC-18 shows a task added while on this tab', async ({ todo }) => {
    await todo.openTab('Active');
    await todo.add('Task C');

    await expect(todo.titles).toHaveText(['Task A', 'Task B', 'Task C']);
  });

  test('TC-19 is empty when every task is completed', async ({ todo }) => {
    await todo.complete('Task A');
    await todo.complete('Task B');
    await todo.openTab('Active');

    await expect(todo.items).toHaveCount(0);
  });
});
