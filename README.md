# CS450 Week 10 – Writing Unit Tests from Requirements

Unit tests for a simple library book borrowing system. This submission covers test design only; the real borrowing logic is not implemented yet.

## Testing Framework

**Jest** is used to run the unit tests. Install dependencies and run tests with:

```bash
npm install
npm test
```

## Requirements Tested

| Requirement | Description | Test(s) |
|-------------|-------------|---------|
| 1 – Active Membership | A member can borrow only if membership is active | Test 2 |
| 2 – Book Availability | A member can borrow only if the book is available | Test 3 |
| 3 – Maximum Borrowed Books | A member can borrow at most 3 books at once | Test 4 |
| 4 – Successful Borrowing | Borrowing allowed when all conditions are met | Tests 1, 5, 6 |
| 5 – Borrowing Result Message | Function returns a clear string message | All tests |

## Test Cases

1. Active member, available book, 0 borrowed books → `"Borrowing allowed"`
2. Inactive member, available book, 0 borrowed books → `"Membership is not active"`
3. Active member, unavailable book, 0 borrowed books → `"Book is not available"`
4. Active member, available book, 3 borrowed books → `"Borrowing limit reached"`
5. Active member, available book, 2 borrowed books → `"Borrowing allowed"`
6. Active member, available book, 1 borrowed book → `"Borrowing allowed"`

## Assumptions

- The borrowing function (`canBorrowBook`) is expected to return a **string message**.
- The `borrowedBooksCount` parameter represents the number of books the member **currently** has borrowed.
- The real borrowing logic is **not implemented yet** because this task asks only for unit tests.
- A minimal placeholder/stub function exists in `src/canBorrowBook.js` only so the test file can import it and run.

## Expected Test Results

Tests are **expected to fail** until the real implementation is added to `canBorrowBook()`. The stub currently returns an empty string, so all assertions will fail until the business rules are implemented.
