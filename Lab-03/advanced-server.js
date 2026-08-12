const http = require('http');
const url = require('url');

const PORT = process.env.PORT || 3000;

const students = [
    { id: 1, name: "Gauri", course: "BCA", marks: 82 },
    { id: 2, name: "Kanak", course: "BCA", marks: 67 },
    { id: 3, name: "Nisha", course: "BCA", marks: 91 },
    { id: 4, name: "Pragya", course: "BCA", marks: 58 },
    { id: 5, name: "Shreya Kashyap", course: "BCA", marks: 74 },
    { id: 6, name: "Shreya", course: "BCA", marks: 88 },
    { id: 7, name: "Mikki", course: "BCA", marks: 63 },
    { id: 8, name: "Bhaskar", course: "BCA", marks: 95 },
    { id: 9, name: "Rishabh", course: "BCA", marks: 71 },
    { id: 10, name: "Aayush", course: "BCA", marks: 49 },
    { id: 11, name: "Aaditya", course: "BIT", marks: 59 },
    { id: 12, name: "Minakshi", course: "BIT", marks: 67 },
    { id: 13, name: "Aakansha", course: "BIT", marks: 49 },
    { id: 14, name: "Dollly", course: "BIT", marks: 49 },
    { id: 15, name: "Sneha", course: "BIT", marks: 49 }
    
];

const server = http.createServer((req, res) => {

    res.setHeader('Content-Type', 'application/json');

    const parsedUrl = url.parse(req.url, true);
    const pathName = parsedUrl.pathname;
    const query = parsedUrl.query;

    if (pathName === '/') {
        res.end(JSON.stringify(students));
    }

    // Only handle /students and /students/course/:course
    if (pathName === '/students' || pathName.startsWith('/students/course/')) {

        let results = [...students];

        // Task 8: Course from route parameter
        if (pathName.startsWith('/students/course/')) {

            const course = pathName.split('/')[3];

            results = results.filter(
                student => student.course.toLowerCase() === course.toLowerCase()
            );
        }

        // Task 3: Course query parameter
        if (query.course) {

            results = results.filter(
                student =>
                    student.course.toLowerCase() === query.course.toLowerCase()
            );
        }

        // Task 7: Validate minMarks
        if (query.minMarks !== undefined) {

            const minMarks = Number(query.minMarks);

            if (isNaN(minMarks)) {

                res.writeHead(400);

                res.end(JSON.stringify({
                    error: "minMarks must be a number"
                }));

                return;
            }

            // Task 3: Minimum marks filter
            results = results.filter(
                student => student.marks >= minMarks
            );
        }

        // Task 4: Partial, case-insensitive search
        if (query.search) {

            const searchText = query.search.toLowerCase();

            results = results.filter(
                student =>
                    student.name.toLowerCase().includes(searchText)
            );
        }

        // Task 5: Sorting
        if (query.sort) {

            if (query.sort !== 'name' && query.sort !== 'marks') {

                res.writeHead(400);

                res.end(JSON.stringify({
                    error: "Invalid sort field. Use 'name' or 'marks'."
                }));

                return;
            }

            const order = query.order || 'asc';

            if (order !== 'asc' && order !== 'desc') {

                res.writeHead(400);

                res.end(JSON.stringify({
                    error: "Invalid order. Use 'asc' or 'desc'."
                }));

                return;
            }

            results.sort((a, b) => {

                let comparison;

                if (query.sort === 'name') {
                    comparison = a.name.localeCompare(b.name);
                } else {
                    comparison = a.marks - b.marks;
                }

                return order === 'desc'
                    ? -comparison
                    : comparison;
            });
        }

        res.end(JSON.stringify(results));

    } else {

        res.writeHead(404);

        res.end(JSON.stringify({
            error: "Route not found"
        }));
    }
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});