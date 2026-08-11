const http = require('http'); 

const PORT = process.env.PORT || 3000;

const students = [ 
 { id: 1, name: "Gauri", course: "BCA" }, 
 { id: 2, name: "Kanak", course: "BCA" }, 
 { id: 3, name: "Nisha", course: "BCA" },
 { id: 4, name: "Pragya", course: "BCA" },
 { id: 5, name: "Nisha", course: "BCA" },
 { id: 6, name: "Shreya", course: "BCA" },
 { id: 7, name: "Mikki", course: "BCA" },
 { id: 8, name: "Yadev", course: "BCA" },
 { id: 9, name: "Rishabh", course: "BCA" },
 { id: 10, name: "Aayush", course: "BCA" },
 { id: 11, name: "Aaditya", course: "BCA" },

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


if (req.url === '/') {
    res.writeHead(302, {
        'Location': '/students'
    });
    res.end();
}

else if (req.url === '/students') {
    res.end(JSON.stringify(students));
}


 else if (req.url === '/students/course/BCA') {
    const bcaStudents = students.filter(s => s.course === 'BCA');

    res.end(JSON.stringify(bcaStudents));
}

else if (req.url === '/students/stats') {

    const totalStudents = students.length;

    const bcaStudents = students.filter(
        s => s.course === 'BCA'
    ).length;

    const bitStudents = students.filter(
        s => s.course === 'BIT'
    ).length;

    const stats = {
        totalStudents: totalStudents,
        BCAStudents: bcaStudents,
        BITStudents: bitStudents
    };

    res.end(JSON.stringify(stats));
}

else if (req.url.startsWith('/students/search/')) {

    const searchName = req.url.split('/')[3].toLowerCase();

    const results = students.filter(
        s => s.name.toLowerCase() === searchName
    );

    if (results.length > 0) {
        res.end(JSON.stringify(results));
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({
            error: "No student found with this name"
        }));
    }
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
//server.listen(3000, () => console.log("Server running on port 3000"));

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
