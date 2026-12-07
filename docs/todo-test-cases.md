# To-Do App Test Cases

Target: [Playwright TodoMVC demo](https://demo.playwright.dev/todomvc/). The spec calls the third tab "Done"; the site labels it "Completed".

**†** marks an expected result the requirements do not define. The automated test records the current behaviour. Those tests carry the `@assumption` tag where noted in the spec files.

| ID | Type | Title | Preconditions | Steps | Expected Result | Priority |
|---|---|---|---|---|---|---|
| **Add tasks** | | | | | | |
| TC-01 | Positive | Add an alphanumeric task | Empty list | Type "Buy 2 apples", press Enter | Task is listed unchecked; input clears† | High |
| TC-02 | Positive | Add several tasks | Empty list | Add Task 1, 2, 3 | All listed in entry order† | High |
| TC-03 | Negative | No Enter, no task | Empty list | Type text, leave the field | No task added | Medium |
| TC-04 | Boundary | Single character | Empty list | Add "a" | Task added† | Medium |
| TC-05 | Boundary | 1000 characters | Empty list | Add a 1000-character string | Full text kept† | Medium |
| TC-06 | Boundary | 100 tasks | Empty list | Add 100 tasks | All 100 listed (a sample, since there is no limit) | Medium |
| TC-07 | Negative | Empty input | Empty list | Press Enter | No task added† (OQ-1) | High |
| TC-08 | Negative | Spaces only | Empty list | Enter 5 spaces | No task added† (OQ-1) | High |
| TC-09 | Edge | Surrounding spaces | Empty list | Add "   Pay rent   " | Saved as "Pay rent"† (OQ-2) | Low |
| TC-10 | Edge | Duplicate text | Empty list | Add "Milk" twice | Two tasks† (OQ-3) | Medium |
| TC-11 | Edge | Symbols, accents, emoji | Empty list | Add non-alphanumeric text | Shown as typed† (OQ-4) | Medium |
| TC-12 | Negative | HTML or script input | Empty list | Add `<img src=x onerror=alert(1)>` | Shown as plain text; nothing runs† (security baseline) | High |
| **All tab** | | | | | | |
| TC-13 | Positive | Shows every task | 1 active, 1 completed | Open All | Both shown with correct checked state | High |
| TC-14 | Edge | State survives tab switching | 1 active, 1 completed | Active → Completed → All | Same tasks and state; All is highlighted† | Medium |
| **Active tab** | | | | | | |
| TC-15 | Positive | Shows new tasks | Task A, B | Open Active | Both shown | High |
| TC-16 | Positive | Hides completed task | Task A, B | Check A on All, open Active | Only B shown | High |
| TC-17 | Edge | Complete while on Active | Task A, B | Open Active, check A | A disappears at once† | High |
| TC-18 | Positive | Add while on Active | Task A, B | Open Active, add C | C appears | Medium |
| TC-19 | Boundary | All tasks completed | Task A, B | Check both, open Active | List is empty | Medium |
| **Done (Completed) tab** | | | | | | |
| TC-20 | Negative | New tasks hidden | Task A, B | Open Completed | No tasks shown | High |
| TC-21 | Positive | Shows completed only | Task A, B | Check B, open Completed | Only B, checked | High |
| TC-22 | Negative | Add while on Completed | Task A, B | Open Completed, add C | C hidden here, listed in Active | Medium |
| TC-23 | Edge | Uncheck a completed task | A completed | Open Completed, uncheck A | A moves back to Active† (OQ-5) | High |
| **Delete tasks** | | | | | | |
| TC-24 | Positive | "x" shows on hover | Task 1, Task 10 | Hover Task 1 | "x" appears for that item only | Medium |
| TC-25 | Positive | Delete from All | Task 1, Task 10 | Delete Task 1, check each tab | Only Task 1 is gone, from every tab | High |
| TC-26 | Positive | Delete from Active | Task 1, Task 10 | Open Active, delete Task 1 | Gone from Active and All | High |
| TC-27 | Edge | Delete a completed task | Task 1 completed | Delete it on Completed | Removed everywhere† (OQ-6) | Medium |
| TC-28 | Boundary | Delete the last task | Task 1, Task 10 | Delete both | List empty; input still usable | Medium |

## Open Questions

1. **Empty input:** should empty or space-only entries be rejected silently, or show a message?
2. **Trimming:** should leading and trailing spaces be removed?
3. **Duplicates:** are identical tasks allowed?
4. **"Alphanumeric":** are symbols, emoji and non-Latin characters allowed or rejected? If rejected, TC-11 must be reversed.
5. **Unchecking:** can a completed task become active again?
6. **Completed tasks:** can they be deleted? "Shown in All and Active but hidden in Done" is read as applying to new tasks.
7. **Length:** is there a maximum or minimum per task? "No limit" is read as referring to the number of tasks.
8. **Persistence:** should tasks and the selected tab survive a reload or browser restart? Not tested.
9. **Extra features:** the demo may offer editing, "toggle all", "Clear completed" and an items-left counter. Are these in scope? Not tested.
10. **Touch and keyboard:** how does a user delete without hover? Not tested.
11. **Browsers and devices:** which must be supported? Only desktop Chromium was run.
