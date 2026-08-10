const http = require('http'); 
const students = [ 
 { id: 1, name: "Aman", course: "BCA" }, 
 { id: 2, name: "Nandani", course: "BCA" }, 
 { id: 3, name: "Abhishek", course: "BIT" } 
]; 

const items = [
    { id: 1, name: "Atomic Habits", author: "James Clear" },
    { id: 2, name: "The Alchemist", author: "Paulo Coelho" },
    { id: 3, name: "Ikigai", author: "Hector Garcia" },
    { id: 4, name: "Rich Dad Poor Dad", author: "Robert Kiyosaki" },
    { id: 5, name: "Harry Potter", author: "J.K. Rowling" }
];
const server = http.createServer((req, res) => { 
 res.setHeader('Content-Type', 'application/json'); 

 if (req.url === '/students') { 
 res.end(JSON.stringify(students)); 
 } 

 else if (req.url === '/students/course/BCA') {
    const bcaStudents = students.filter(s => s.course === 'BCA');

    res.end(JSON.stringify(bcaStudents));
}

else if (req.url.startsWith('/students/')) {

    const idText = req.url.split('/')[2];

    if (isNaN(idText)) {
        res.writeHead(400);
        res.end(JSON.stringify({
            error: "Student ID must be a number"
        }));
        return;
    }

    const id = Number(idText);

    const student = students.find(s => s.id === id);

    if (student) {
        res.end(JSON.stringify(student));
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({
            error: "Student not found"
        }));
    }
}

else if (req.url === '/items') {
    res.end(JSON.stringify(items));
}

else if (req.url.startsWith('/items/')) {
    const id = Number(req.url.split('/')[2]);
    const item = items.find(i => i.id === id);

    if (item) {
        res.end(JSON.stringify(item));
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ error: "Item not found" }));
    }
}

else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Route not found" }));
}
}); 
server.listen(3000, () => console.log("Server running on port 3000"));
