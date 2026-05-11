import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useBookStore = create(
  persist(
    (set) => ({
      books: [],
      addBook: (book) =>
        set((state) => ({
          books: [...state.books, { ...book, id: Date.now() }],
        })),
      deleteBook: (id) =>
        set((state) => ({
          books: state.books.filter((book) => book.id !== id),
        })),
      clearBooks: () => set({ books: [] }),
    }),
    {
      name: "bookstore-storage",
      storage: createJSONStorage(() => localStorage), //localStorage //sessionStorage
    },
  ),
);

export default useBookStore;
