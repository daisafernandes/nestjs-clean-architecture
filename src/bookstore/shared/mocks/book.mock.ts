export const mockBook = {
  title: 'Book Title',
  description: 'Book Description',
};

export const mockBookResult = {
  id: '13246-465798',
  title: 'Book Title',
  description: 'Book Description',
};

export const prismaMock = {
  book: {
    create: jest.fn().mockReturnValue(mockBookResult),
    findMany: jest.fn().mockResolvedValue(mockBookResult),
    findUnique: jest.fn().mockResolvedValue(mockBookResult),
    update: jest.fn().mockResolvedValue(mockBookResult),
    delete: jest.fn(),
  },
};
