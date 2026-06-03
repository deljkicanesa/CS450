const { canBorrowBook } = require("../src/canBorrowBook");

describe("canBorrowBook", () => {
  describe("Requirement 4 & 5 – Successful borrowing and result messages", () => {
    test("Test 1: active member, available book, 0 borrowed books returns 'Borrowing allowed'", () => {
      // Arrange
      const isMembershipActive = true;
      const isBookAvailable = true;
      const borrowedBooksCount = 0;

      // Act
      const result = canBorrowBook(
        isMembershipActive,
        isBookAvailable,
        borrowedBooksCount
      );

      // Assert
      expect(result).toBe("Borrowing allowed");
    });

    test("Test 5: active member, available book, 2 borrowed books returns 'Borrowing allowed'", () => {
      // Arrange
      const isMembershipActive = true;
      const isBookAvailable = true;
      const borrowedBooksCount = 2;

      // Act
      const result = canBorrowBook(
        isMembershipActive,
        isBookAvailable,
        borrowedBooksCount
      );

      // Assert
      expect(result).toBe("Borrowing allowed");
    });

    test("Test 6: active member, available book, 1 borrowed book returns 'Borrowing allowed'", () => {
      // Arrange
      const isMembershipActive = true;
      const isBookAvailable = true;
      const borrowedBooksCount = 1;

      // Act
      const result = canBorrowBook(
        isMembershipActive,
        isBookAvailable,
        borrowedBooksCount
      );

      // Assert
      expect(result).toBe("Borrowing allowed");
    });
  });

  describe("Requirement 1 – Active membership", () => {
    test("Test 2: inactive member, available book, 0 borrowed books returns 'Membership is not active'", () => {
      // Arrange
      const isMembershipActive = false;
      const isBookAvailable = true;
      const borrowedBooksCount = 0;

      // Act
      const result = canBorrowBook(
        isMembershipActive,
        isBookAvailable,
        borrowedBooksCount
      );

      // Assert
      expect(result).toBe("Membership is not active");
    });
  });

  describe("Requirement 2 – Book availability", () => {
    test("Test 3: active member, unavailable book, 0 borrowed books returns 'Book is not available'", () => {
      // Arrange
      const isMembershipActive = true;
      const isBookAvailable = false;
      const borrowedBooksCount = 0;

      // Act
      const result = canBorrowBook(
        isMembershipActive,
        isBookAvailable,
        borrowedBooksCount
      );

      // Assert
      expect(result).toBe("Book is not available");
    });
  });

  describe("Requirement 3 – Maximum number of borrowed books", () => {
    test("Test 4: active member, available book, 3 borrowed books returns 'Borrowing limit reached'", () => {
      // Arrange
      const isMembershipActive = true;
      const isBookAvailable = true;
      const borrowedBooksCount = 3;

      // Act
      const result = canBorrowBook(
        isMembershipActive,
        isBookAvailable,
        borrowedBooksCount
      );

      // Assert
      expect(result).toBe("Borrowing limit reached");
    });
  });
});
