import { test, expect } from '../../pages/todo/fixtures';

test.describe('All tab', () => {
  test.beforeEach(async ({ todo }) => {
    await todo.add('Open task', 'Finished task');
    await todo.complete('Finished task');
  });

  test('TC-13 shows both active and completed tasks', async ({ todo }) => {
    await todo.openTab('All');

    await expect(todo.titles).toHaveText(['Open task', 'Finished task']);
    await expect(todo.checkbox('Open task')).not.toBeChecked();
    await expect(todo.checkbox('Finished task')).toBeChecked();
  });

  test('TC-14 keeps tasks and state across tab switches', async ({ todo }) => {
    await todo.openTab('Active');
    await todo.openTab('Completed');
    await todo.openTab('All');

    await expect(todo.tab('All')).toHaveClass(/selected/);
    await expect(todo.titles).toHaveText(['Open task', 'Finished task']);
    await expect(todo.checkbox('Finished task')).toBeChecked();
  });
});
