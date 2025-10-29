import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { SearchBar } from "@/components/SearchBar";
import { BookCard } from "@/components/BookCard";
import { BookDetails } from "@/components/BookDetails";
import { Book, SearchResponse } from "@/types/book";
import { Loader2, BookOpen, Search as SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const fetchBooks = async (query: string, searchType: string): Promise<SearchResponse> => {
  const params = new URLSearchParams({
    [searchType]: query,
    limit: "24",
  });

  const response = await fetch(`https://openlibrary.org/search.json?${params}`);
  if (!response.ok) {
    throw new Error("Failed to fetch books");
  }
  return response.json();
};

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchType, setSearchType] = useState("title");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const { data, isLoading, error } = useQuery({
    queryKey: ["books", searchQuery, searchType],
    queryFn: () => fetchBooks(searchQuery, searchType),
    enabled: searchQuery.length > 0,
  });

  const handleSearch = (query: string, type: string) => {
    setSearchQuery(query);
    setSearchType(type);
    setHasSearched(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/30">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-lg shadow-[var(--shadow-book)]">
              <BookOpen className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                BookFinder
              </h1>
              <p className="text-sm text-muted-foreground">Discover your next great read</p>
            </div>
          </div>
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {!hasSearched && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="p-6 bg-primary/10 rounded-full mb-6">
              <SearchIcon className="w-16 h-16 text-primary" />
            </div>
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              Start Your Literary Journey
            </h2>
            <p className="text-muted-foreground max-w-md mb-8">
              Search by title, author, or subject to discover books from the Open Library collection
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <Button
                variant="outline"
                onClick={() => handleSearch("science fiction", "subject")}
                className="border-border hover:bg-primary/10 hover:text-primary hover:border-primary"
              >
                Science Fiction
              </Button>
              <Button
                variant="outline"
                onClick={() => handleSearch("psychology", "subject")}
                className="border-border hover:bg-primary/10 hover:text-primary hover:border-primary"
              >
                Psychology
              </Button>
              <Button
                variant="outline"
                onClick={() => handleSearch("history", "subject")}
                className="border-border hover:bg-primary/10 hover:text-primary hover:border-primary"
              >
                History
              </Button>
            </div>
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col items-center justify-center min-h-[400px]">
            <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">Searching the library...</p>
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center justify-center min-h-[400px]">
            <div className="p-4 bg-destructive/10 rounded-lg border border-destructive/20 max-w-md text-center">
              <p className="text-destructive font-medium mb-2">Oops! Something went wrong</p>
              <p className="text-sm text-muted-foreground">
                Unable to fetch books. Please try again later.
              </p>
            </div>
          </div>
        )}

        {data && data.docs.length === 0 && (
          <div className="flex flex-col items-center justify-center min-h-[400px]">
            <BookOpen className="w-16 h-16 text-muted-foreground/50 mb-4" />
            <p className="text-xl font-medium text-foreground mb-2">No books found</p>
            <p className="text-muted-foreground">Try a different search term</p>
          </div>
        )}

        {data && data.docs.length > 0 && (
          <div>
            <div className="mb-6">
              <p className="text-muted-foreground">
                Found <span className="font-semibold text-foreground">{data.numFound.toLocaleString()}</span> books
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {data.docs.map((book) => (
                <BookCard
                  key={book.key}
                  book={book}
                  onClick={() => setSelectedBook(book)}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      <BookDetails
        book={selectedBook}
        open={!!selectedBook}
        onOpenChange={(open) => !open && setSelectedBook(null)}
      />

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>Powered by Open Library API • Built for students, by students</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
