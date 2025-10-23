import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ExternalLink, MapPin, DollarSign } from "lucide-react";
import { useState } from "react";

const Universities = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const universities = [
    {
      name: "Massachusetts Institute of Technology",
      logo: "🎓",
      country: "USA",
      region: "Massachusetts",
      boards: ["IGCSE", "IB", "AP"],
      tuition: "$53,450/year",
      programs: ["Engineering", "Computer Science", "Business"],
      website: "https://mit.edu",
      deadline: "January 1, 2024",
    },
    {
      name: "University of Oxford",
      logo: "🏛️",
      country: "United Kingdom",
      region: "Oxfordshire",
      boards: ["IGCSE", "A-Levels", "IB"],
      tuition: "£9,250/year",
      programs: ["Law", "Medicine", "Humanities"],
      website: "https://ox.ac.uk",
      deadline: "October 15, 2023",
    },
    {
      name: "National University of Singapore",
      logo: "🌏",
      country: "Singapore",
      region: "Central Singapore",
      boards: ["CBSE", "IGCSE", "IB"],
      tuition: "S$17,200/year",
      programs: ["Business", "Engineering", "Science"],
      website: "https://nus.edu.sg",
      deadline: "March 15, 2024",
    },
    {
      name: "University of Toronto",
      logo: "🍁",
      country: "Canada",
      region: "Ontario",
      boards: ["CBSE", "IGCSE", "IB"],
      tuition: "CAD $58,160/year",
      programs: ["Computer Science", "Medicine", "Arts"],
      website: "https://utoronto.ca",
      deadline: "January 15, 2024",
    },
    {
      name: "University of Zambia",
      logo: "🇿🇲",
      country: "Zambia",
      region: "Lusaka",
      boards: ["CBSE", "IGCSE", "Zambian Certificate"],
      tuition: "ZMW 25,000/year",
      programs: ["Engineering", "Medicine", "Business", "Agriculture"],
      website: "https://unza.zm",
      deadline: "March 31, 2024",
    },
    {
      name: "Copperbelt University",
      logo: "⚒️",
      country: "Zambia",
      region: "Kitwe",
      boards: ["CBSE", "IGCSE", "Zambian Certificate"],
      tuition: "ZMW 18,000/year",
      programs: ["Mining Engineering", "Business", "Education", "Science"],
      website: "https://cbu.edu.zm",
      deadline: "April 15, 2024",
    },
    {
      name: "Mulungushi University",
      logo: "🌾",
      country: "Zambia",
      region: "Kabwe",
      boards: ["CBSE", "IGCSE", "Zambian Certificate"],
      tuition: "ZMW 15,000/year",
      programs: ["Agriculture", "Engineering", "Education", "Information Technology"],
      website: "https://mu.ac.zm",
      deadline: "May 1, 2024",
    },
    {
      name: "Zambia Open University",
      logo: "📚",
      country: "Zambia",
      region: "Lusaka",
      boards: ["CBSE", "IGCSE", "Zambian Certificate"],
      tuition: "ZMW 12,000/year",
      programs: ["Distance Learning", "Business", "Education", "Health Sciences"],
      website: "https://zaou.ac.zm",
      deadline: "June 30, 2024",
    },
  ];

  const filteredUniversities = universities.filter((uni) =>
    uni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    uni.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8 animate-fade-in">
          <div className="mb-6">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              University Explorer
            </h1>
            <p className="text-muted-foreground text-lg">
              Discover universities around the world
            </p>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by university name or country..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 shadow-card"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
          {filteredUniversities.map((uni, index) => (
            <Card key={index} className="gradient-card border-0 shadow-card hover:shadow-elegant transition-smooth">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="text-5xl animate-float">{uni.logo}</div>
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{uni.name}</CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <MapPin className="h-4 w-4" />
                      <span>{uni.region}, {uni.country}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {uni.boards.map((board, i) => (
                        <Badge key={i} variant="secondary" className="bg-primary/10 text-primary">
                          {board}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Popular Programs</p>
                  <div className="flex flex-wrap gap-2">
                    {uni.programs.map((program, i) => (
                      <Badge key={i} variant="outline">{program}</Badge>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="h-4 w-4 text-accent" />
                  <span className="font-semibold">{uni.tuition}</span>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-1">Application Deadline</p>
                  <p className="font-semibold">{uni.deadline}</p>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => window.open(uni.website, '_blank')}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Visit Website
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Universities;
