import { test, expect } from '../../pages/todo/fixtures';

test.describe('Add tasks', () => {
  test('TC-01 adds an alphanumeric task with Enter', async ({ todo }) => {
    await todo.add('Buy 2 apples');

    await expect(todo.titles).toHaveText(['Buy 2 apples']);
    await expect(todo.input).toHaveValue('');
    await expect(todo.checkbox('Buy 2 apples')).not.toBeChecked();
  });

  test('TC-02 adds several tasks in entry order', async ({ todo }) => {
    await todo.add('Task 1', 'Task 2', 'Task 3');

    await expect(todo.titles).toHaveText(['Task 1', 'Task 2', 'Task 3']);
  });

  test('TC-03 does not add a task without Enter', async ({ todo }) => {
    await todo.input.fill('Not submitted');
    await todo.input.blur();

    await expect(todo.items).toHaveCount(0);
  });

  test('TC-04 accepts a single character', async ({ todo }) => {
    await todo.add('a');

    await expect(todo.titles).toHaveText(['a']);
  });

  test('TC-05 accepts a 1000 character task', async ({ todo }) => {
    const long = 'a1'.repeat(500);
    await todo.add(long);

    await expect(todo.titles).toHaveText([long]);
  });

  test('TC-06 accepts 100 tasks', async ({ todo }) => {
    const tasks = Array.from({ length: 100 }, (_, i) => `Task ${i + 1}`);
    await todo.add(...tasks);

    await expect(todo.titles).toHaveText(tasks);
  });

  // @assumption: the spec does not define these. They record the current behaviour.
  test('TC-07 ignores Enter on empty input @assumption', async ({ todo }) => {
    await todo.input.press('Enter');

    await expect(todo.items).toHaveCount(0);
  });

  test('TC-08 ignores whitespace-only input @assumption', async ({ todo }) => {
    await todo.add('     ');

    await expect(todo.items).toHaveCount(0);
  });

  test('TC-09 trims surrounding spaces @assumption', async ({ todo }) => {
    await todo.add('   Pay rent   ');

    await expect(todo.titles).toHaveText('Pay rent', { useInnerText: true });
  });

  test('TC-10 allows duplicate tasks @assumption', async ({ todo }) => {
    await todo.add('Milk', 'Milk');

    await expect(todo.titles).toHaveText(['Milk', 'Milk']);
  });

  test('TC-11 shows symbols, accents and emoji as typed @assumption', async ({ todo }) => {
    const text = '!@#$%^&*() ñandú 日本 ✅';
    await todo.add(text);

    await expect(todo.titles).toHaveText([text]);
  });

  test('TC-12 renders markup as plain text and runs no script', async ({ todo, page }) => {
    const dialogs: string[] = [];
    page.on('dialog', async (dialog) => {
      dialogs.push(dialog.message());
      await dialog.dismiss();
    });
    const payload = '<img src=x onerror=alert(1)>';

    await todo.add(payload);

    await expect(todo.titles).toHaveText([payload]);
    await expect(todo.items.locator('img')).toHaveCount(0);
    expect(dialogs).toEqual([]);
  });
});
