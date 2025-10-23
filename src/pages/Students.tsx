import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Plus, Mail, Phone } from "lucide-react";
import { useState } from "react";

const Students = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    phone: "",
    board: "",
    status: "Active",
    average: "0%",
    attendance: "0%",
  });
  const [students, setStudents] = useState([
    {
      name: "Alice Johnson",
      email: "alice.j@email.com",
      phone: "+1 234-567-8901",
      board: "IGCSE",
      status: "Active",
      average: "92%",
      attendance: "98%",
    },
    {
      name: "Bob Williams",
      email: "bob.w@email.com",
      phone: "+1 234-567-8902",
      board: "CBSE",
      status: "Active",
      average: "85%",
      attendance: "95%",
    },
    {
      name: "Charlie Brown",
      email: "charlie.b@email.com",
      phone: "+1 234-567-8903",
      board: "State Board",
      status: "Active",
      average: "78%",
      attendance: "92%",
    },
    {
      name: "Diana Prince",
      email: "diana.p@email.com",
      phone: "+1 234-567-8904",
      board: "IB",
      status: "Active",
      average: "95%",
      attendance: "100%",
    },
  ]);

  const handleAddStudent = () => {
    if (newStudent.name && newStudent.email && newStudent.phone && newStudent.board) {
      setStudents([...students, newStudent]);
      setNewStudent({
        name: "",
        email: "",
        phone: "",
        board: "",
        status: "Active",
        average: "0%",
        attendance: "0%",
      });
      setIsDialogOpen(false);
    }
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Student Management
              </h1>
              <p className="text-muted-foreground text-lg">
                Track and manage all your students in one place
              </p>
            </div>
            <Button
              className="gradient-primary text-white shadow-elegant hover:opacity-90"
              onClick={() => setIsDialogOpen(true)}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Student
            </Button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search students..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 shadow-card"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          {filteredStudents.map((student, index) => (
            <Card key={index} className="gradient-card border-0 shadow-card hover:shadow-elegant transition-smooth">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl mb-2">{student.name}</CardTitle>
                    <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                      {student.board}
                    </Badge>
                  </div>
                  <Badge className="gradient-accent text-white border-0">
                    {student.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span>{student.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>{student.phone}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Average Grade</p>
                    <p className="text-2xl font-bold text-primary">{student.average}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Attendance</p>
                    <p className="text-2xl font-bold text-accent">{student.attendance}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4"
                  onClick={() => {
                    setSelectedStudent(student);
                    setIsDetailsDialogOpen(true);
                  }}
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Student</DialogTitle>
            <DialogDescription>
              Enter the student's information below.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={newStudent.name}
                onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                placeholder="Enter student name"
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={newStudent.email}
                onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                placeholder="Enter email address"
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={newStudent.phone}
                onChange={(e) => setNewStudent({ ...newStudent, phone: e.target.value })}
                placeholder="Enter phone number"
              />
            </div>
            <div>
              <Label htmlFor="board">Board</Label>
              <Select value={newStudent.board} onValueChange={(value) => setNewStudent({ ...newStudent, board: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select board" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="IGCSE">IGCSE</SelectItem>
                  <SelectItem value="CBSE">CBSE</SelectItem>
                  <SelectItem value="IB">IB</SelectItem>
                  <SelectItem value="State Board">State Board</SelectItem>
                  <SelectItem value="A-Levels">A-Levels</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddStudent} className="gradient-primary text-white">
              Add Student
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isDetailsDialogOpen} onOpenChange={setIsDetailsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Student Details</DialogTitle>
            <DialogDescription>
              Complete information for {selectedStudent?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedStudent && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{selectedStudent.name}</h3>
                <Badge className="gradient-accent text-white border-0">
                  {selectedStudent.status}
                </Badge>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{selectedStudent.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{selectedStudent.phone}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t">
                  <span className="text-sm font-medium">Board:</span>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {selectedStudent.board}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="text-center p-3 bg-primary/5 rounded-lg">
                    <p className="text-2xl font-bold text-primary">{selectedStudent.average}</p>
                    <p className="text-xs text-muted-foreground">Average Grade</p>
                  </div>
                  <div className="text-center p-3 bg-accent/5 rounded-lg">
                    <p className="text-2xl font-bold text-accent">{selectedStudent.attendance}</p>
                    <p className="text-xs text-muted-foreground">Attendance</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Students;
