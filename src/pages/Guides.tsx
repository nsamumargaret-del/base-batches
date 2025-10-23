import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Search, BookOpen, Clock, ExternalLink } from "lucide-react";
import { useState } from "react";

const Guides = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const guides = [
    {
      title: "Effective Time Management for Students",
      category: "Study Skills",
      description: "Learn how to organize your schedule, prioritize tasks, and maximize productivity.",
      readTime: "5 min read",
      tags: ["Productivity", "Planning"],
      content: "Time management is crucial for academic success. Start by creating a weekly schedule that includes classes, study time, meals, and extracurricular activities. Use tools like planners or digital calendars to track your commitments. Prioritize tasks using the Eisenhower Matrix: divide tasks into urgent/important categories. Break large assignments into smaller, manageable chunks. Avoid procrastination by using techniques like the Pomodoro method: 25 minutes of focused work followed by a 5-minute break. Remember to include time for rest and self-care to prevent burnout.",
    },
    {
      title: "Choosing the Right University Major",
      category: "Career Guidance",
      description: "A comprehensive guide to help you discover your interests and select the perfect major.",
      readTime: "8 min read",
      tags: ["Career", "Planning"],
      content: "Choosing a major is one of the most important decisions you'll make in college. Start by assessing your interests, strengths, and values. Take career assessment tests and talk to academic advisors. Research different majors through informational interviews with professionals in those fields. Consider job market trends and salary potential, but don't choose a major solely based on money. Think about your long-term goals and how different majors align with them. Remember, it's okay to change majors if you discover new interests during your college journey.",
    },
    {
      title: "SAT Math Preparation Strategies",
      category: "Exam Prep",
      description: "Master SAT Math with proven strategies, practice tips, and test-taking techniques.",
      readTime: "12 min read",
      tags: ["SAT", "Mathematics"],
      content: "SAT Math covers algebra, geometry, and data analysis. Focus on understanding concepts rather than memorizing formulas. Practice regularly with official SAT questions. Learn to identify which math concepts are tested and practice them systematically. Use process of elimination on multiple-choice questions. For grid-in questions, double-check your work. Time management is key - don't spend too much time on one question. Review your mistakes to understand patterns in errors. Consider taking a prep course or using online resources for additional practice.",
    },
    {
      title: "Building a Strong College Application",
      category: "Career Guidance",
      description: "Stand out from the crowd with tips on essays, recommendations, and extracurriculars.",
      readTime: "10 min read",
      tags: ["College", "Applications"],
      content: "A strong college application tells your unique story. Start with excellent grades and test scores as the foundation. Write compelling personal essays that showcase your voice and experiences. Secure strong letters of recommendation from teachers who know you well. Build a resume of meaningful extracurricular activities, leadership roles, and community service. Highlight special talents or achievements. Research colleges thoroughly and tailor your applications to each school. Submit all materials on time and follow up if necessary.",
    },
    {
      title: "Note-Taking Methods That Actually Work",
      category: "Study Skills",
      description: "Discover effective note-taking techniques including Cornell, Mind Mapping, and more.",
      readTime: "6 min read",
      tags: ["Study", "Notes"],
      content: "Effective note-taking improves learning and retention. The Cornell method divides pages into sections for notes, cues, and summaries. Mind mapping visually organizes information with a central idea and branches. The outline method uses bullet points and indentation for hierarchy. Charting works well for comparisons. Box and bullet method combines words and visuals. Choose a method that fits your learning style and the subject matter. Review and revise notes regularly to reinforce learning.",
    },
    {
      title: "Understanding Different Education Boards",
      category: "Educational Systems",
      description: "Compare CBSE, IGCSE, IB, and State Boards to understand their unique features.",
      readTime: "15 min read",
      tags: ["Education", "Comparison"],
      content: "Different education boards offer varied curricula and assessment methods. CBSE focuses on Indian education with a mix of theory and practical learning. IGCSE provides international curriculum with global recognition. IB emphasizes holistic development through inquiry-based learning. State boards vary by region but often align with local languages and cultures. Consider factors like curriculum rigor, assessment methods, college acceptance, and your learning style when choosing. Each board has its strengths and may be better suited for different career paths and educational goals.",
    },
  ];

  const categories = ["All", "Study Skills", "Career Guidance", "Exam Prep", "Educational Systems"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredGuides = guides.filter((guide) => {
    const matchesSearch = guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || guide.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8 animate-fade-in">
          <div className="mb-6">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Resource Library
            </h1>
            <p className="text-muted-foreground text-lg">
              Curated guides and resources for academic success
            </p>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search guides..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 shadow-card"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className={selectedCategory === category ? "gradient-primary text-white" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {filteredGuides.map((guide, index) => (
            <Card key={index} className="gradient-card border-0 shadow-card hover:shadow-elegant transition-smooth">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <Badge className="gradient-accent text-white border-0">
                    {guide.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{guide.readTime}</span>
                  </div>
                </div>
                <CardTitle className="text-lg leading-tight">{guide.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {guide.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {guide.tags.map((tag, i) => (
                    <Badge key={i} variant="secondary" className="text-xs bg-primary/10 text-primary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setSelectedGuide(guide);
                    setIsDialogOpen(true);
                  }}
                >
                  <BookOpen className="mr-2 h-4 w-4" />
                  Read Guide
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          {selectedGuide && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedGuide.title}</DialogTitle>
                <DialogDescription className="flex items-center gap-4 text-sm">
                  <Badge className="gradient-accent text-white border-0">
                    {selectedGuide.category}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{selectedGuide.readTime}</span>
                  </div>
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <p className="text-muted-foreground">{selectedGuide.description}</p>
                <div className="flex flex-wrap gap-2">
                  {selectedGuide.tags.map((tag, i) => (
                    <Badge key={i} variant="secondary" className="text-xs bg-primary/10 text-primary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="prose prose-sm max-w-none">
                  <p className="text-sm leading-relaxed">{selectedGuide.content}</p>
                </div>
                <Button 
                  className="w-full mt-4"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Close
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Guides;
