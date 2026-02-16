// ============================================================================
// READING LIST PAGE - Books, documentaries, and courses
// ============================================================================

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { readingList, books, documentaries, courses, articles } from '@/data';
import { Search, BookOpen, Film, GraduationCap, FileText, ExternalLink, Tag } from 'lucide-react';

export function ReadingListPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filterItems = (items: typeof readingList) => {
    return items.filter(item => {
      const matchesSearch = !searchQuery || 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesTag = !selectedTag || item.tags.includes(selectedTag);
      
      return matchesSearch && matchesTag;
    });
  };

  const filteredBooks = filterItems(books);
  const filteredDocumentaries = filterItems(documentaries);
  const filteredCourses = filterItems(courses);
  const filteredArticles = filterItems(articles);

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">Reading List</h1>
          <p className="text-muted-foreground max-w-2xl">
            Curated books, documentaries, courses, and articles for deeper learning about 
            Puerto Rico's history, culture, and politics.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by title, author, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedTag && (
              <Badge 
                variant="secondary" 
                className="cursor-pointer"
                onClick={() => setSelectedTag(null)}
              >
                {selectedTag} ×
              </Badge>
            )}
          </div>
        </div>

        {/* Popular Tags */}
        {!searchQuery && !selectedTag && (
          <div className="mb-8">
            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
              <Tag className="h-4 w-4" /> Popular Topics
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Political Status', 'Hurricane Maria', 'Nuyorican', 'Colonialism', 'Operation Bootstrap', 'PROMESA'].map(tag => (
                <Badge 
                  key={tag}
                  variant="outline"
                  className="cursor-pointer hover:bg-muted"
                  onClick={() => setSelectedTag(tag)}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Content Tabs */}
        <Tabs defaultValue="books" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="books" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" /> 
              <span className="hidden sm:inline">Books</span>
              <span className="sm:hidden">Books</span>
            </TabsTrigger>
            <TabsTrigger value="documentaries" className="flex items-center gap-2">
              <Film className="h-4 w-4" /> 
              <span className="hidden sm:inline">Documentaries</span>
              <span className="sm:hidden">Docs</span>
            </TabsTrigger>
            <TabsTrigger value="courses" className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4" /> 
              <span className="hidden sm:inline">Courses</span>
              <span className="sm:hidden">Courses</span>
            </TabsTrigger>
            <TabsTrigger value="articles" className="flex items-center gap-2">
              <FileText className="h-4 w-4" /> 
              <span className="hidden sm:inline">Articles</span>
              <span className="sm:hidden">Articles</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="books" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBooks.map(book => (
                <ReadingCard key={book.id} item={book} />
              ))}
            </div>
            {filteredBooks.length === 0 && (
              <p className="text-center text-muted-foreground py-12">No books match your search.</p>
            )}
          </TabsContent>

          <TabsContent value="documentaries" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDocumentaries.map(doc => (
                <ReadingCard key={doc.id} item={doc} />
              ))}
            </div>
            {filteredDocumentaries.length === 0 && (
              <p className="text-center text-muted-foreground py-12">No documentaries match your search.</p>
            )}
          </TabsContent>

          <TabsContent value="courses" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map(course => (
                <ReadingCard key={course.id} item={course} />
              ))}
            </div>
            {filteredCourses.length === 0 && (
              <p className="text-center text-muted-foreground py-12">No courses match your search.</p>
            )}
          </TabsContent>

          <TabsContent value="articles" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map(article => (
                <ReadingCard key={article.id} item={article} />
              ))}
            </div>
            {filteredArticles.length === 0 && (
              <p className="text-center text-muted-foreground py-12">No articles match your search.</p>
            )}
          </TabsContent>
        </Tabs>

        {/* Affiliate Disclaimer */}
        <div className="mt-16 p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground">
            <strong>Affiliate Disclosure:</strong> Some links on this page are affiliate links. 
            If you purchase through these links, we may earn a small commission at no extra cost 
            to you. This helps support the maintenance of this educational resource. We only 
            recommend materials we genuinely believe will be valuable to our readers.
          </p>
        </div>
      </div>
    </div>
  );
}

function ReadingCard({ item }: { item: typeof readingList[0] }) {
  const typeIcons = {
    book: BookOpen,
    documentary: Film,
    course: GraduationCap,
    article: FileText,
  };

  const Icon = typeIcons[item.type];

  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <span className="text-sm text-muted-foreground">{item.year}</span>
        </div>
        <CardTitle className="text-lg mt-3">{item.title}</CardTitle>
        <CardDescription>by {item.author}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <p className="text-sm text-muted-foreground mb-4 flex-1">
          {item.description}
        </p>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {item.tags.slice(0, 3).map(tag => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex gap-2">
          {item.affiliateUrl && (
            <Button asChild variant="default" size="sm" className="flex-1">
              <a href={item.affiliateUrl} target="_blank" rel="noopener noreferrer sponsored">
                View {item.type === 'book' ? 'on Amazon' : item.type === 'course' ? 'Course' : 'More'}
              </a>
            </Button>
          )}
          {item.url && (
            <Button asChild variant="outline" size="sm">
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
