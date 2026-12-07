import { test, expect } from '../../pages/todo/fixtures';

test.describe('Delete tasks', () => {
  test.beforeEach(async ({ todo }) => {
    await todo.add('Task 1', 'Task 10');
  });

  test('TC-24 shows the x icon only while hovering the item', async ({ todo }) => {
    await expect(todo.deleteButton('Task 1')).toBeHidden();

    await todo.item('Task 1').hover();

    await expect(todo.deleteButton('Task 1')).toBeVisible();
    await expect(todo.deleteButton('Task 10')).toBeHidden();
  });

  test('TC-25 deletes only the chosen task from All and Active', async ({ todo }) => {
    await todo.delete('Task 1');

    await expect(todo.titles).toHaveText(['Task 10']);
    await todo.openTab('Active');
    await expect(todo.titles).toHaveText(['Task 10']);
    await todo.openTab('Completed');
    await expect(todo.items).toHaveCount(0);
  });

  test('TC-26 deletes a task from the Active tab', async ({ todo }) => {
    await todo.openTab('Active');
    await todo.delete('Task 1');

    await expect(todo.titles).toHaveText(['Task 10']);
    await todo.openTab('All');
    await expect(todo.titles).toHaveText(['Task 10']);
  });

  test('TC-27 deletes a completed task from the Done tab @assumption', async ({ todo }) => {
    await todo.complete('Task 1');
    await todo.openTab('Completed');
    await todo.delete('Task 1');

    await expect(todo.items).toHaveCount(0);
    await todo.openTab('All');
    await expect(todo.titles).toHaveText(['Task 10']);
  });

  test('TC-28 leaves an empty list after deleting the last task', async ({ todo }) => {
    await todo.delete('Task 1');
    await todo.delete('Task 10');

    await expect(todo.items).toHaveCount(0);
    await expect(todo.input).toBeEditable();
  });
});
