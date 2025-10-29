import { Book } from "@/types/book";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Calendar, User, Globe } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface BookDetailsProps {
  book: Book | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const BookDetails = ({ book, open, onOpenChange }: BookDetailsProps) => {
  if (!book) return null;

  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
    : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl text-foreground">{book.title}</DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[calc(90vh-120px)]">
          <div className="grid md:grid-cols-[300px,1fr] gap-6 p-1">
            <div className="space-y-4">
              <div className="aspect-[2/3] bg-secondary rounded-lg overflow-hidden shadow-[var(--shadow-book)]">
                {coverUrl ? (
                  <img
                    src={coverUrl}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <BookOpen className="w-24 h-24 text-muted-foreground opacity-50" />
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {book.author_name && book.author_name.length > 0 && (
                <div className="flex items-start gap-2">
                  <User className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Author(s)</p>
                    <p className="text-foreground">{book.author_name.join(", ")}</p>
                  </div>
                </div>
              )}

              {book.first_publish_year && (
                <div className="flex items-start gap-2">
                  <Calendar className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">First Published</p>
                    <p className="text-foreground">{book.first_publish_year}</p>
                  </div>
                </div>
              )}

              {book.language && book.language.length > 0 && (
                <div className="flex items-start gap-2">
                  <Globe className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Languages</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {book.language.slice(0, 5).map((lang) => (
                        <Badge key={lang} variant="secondary" className="bg-secondary text-secondary-foreground">
                          {lang}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {book.subject && book.subject.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Subjects</p>
                  <div className="flex flex-wrap gap-2">
                    {book.subject.slice(0, 10).map((subject) => (
                      <Badge key={subject} className="bg-primary/10 text-primary border-primary/20">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {book.publisher && book.publisher.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Publishers</p>
                  <p className="text-sm text-foreground">{book.publisher.slice(0, 3).join(", ")}</p>
                </div>
              )}

              {book.isbn && book.isbn.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">ISBN</p>
                  <p className="text-sm font-mono text-foreground">{book.isbn[0]}</p>
                </div>
              )}
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};
