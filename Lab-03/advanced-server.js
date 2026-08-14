const http = require("http");
const url = require("url");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;

const frontendPath = path.join(__dirname, "..", "frontend");
const imagesPath = path.join(__dirname, "..", "images");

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

function serveFile(filePath, contentType, res) {

    fs.readFile(filePath, (err, data) => {

        if (err) {

            console.log("File error:", filePath);
            console.log(err.message);

            res.writeHead(404, {
                "Content-Type": "text/plain"
            });

            res.end("File not found.");

            return;
        }

        res.writeHead(200, {
            "Content-Type": contentType
        });

        res.end(data);
    });
}


const server = http.createServer((req, res) => {

    const parsedUrl = url.parse(req.url, true);

    const pathName = parsedUrl.pathname;
    const query = parsedUrl.query;


    // ==========================================
    // FRONTEND
    // ==========================================

    if (pathName === "/") {

        serveFile(
            path.join(frontendPath, "index.html"),
            "text/html",
            res
        );

        return;
    }


    // ==========================================
    // CSS
    // ==========================================

    if (pathName === "/style.css") {

        serveFile(
            path.join(frontendPath, "style.css"),
            "text/css",
            res
        );

        return;
    }


    // ==========================================
    // JAVASCRIPT
    // ==========================================

    if (pathName === "/script.js") {

        serveFile(
            path.join(frontendPath, "script.js"),
            "application/javascript",
            res
        );

        return;
    }


    // ==========================================
    // IMAGES
    // ==========================================

    if (pathName.startsWith("/images/")) {

        const imageName =
            pathName.replace("/images/", "");

        const imagePath =
            path.join(imagesPath, imageName);

        serveFile(
            imagePath,
            "image/png",
            res
        );

        return;
    }


    // ==========================================
    // STUDENT API
    // ==========================================

    if (
        pathName === "/students" ||
        pathName.startsWith("/students/course/")
    ) {

        res.setHeader(
            "Content-Type",
            "application/json"
        );


        let results = [...students];


        // COURSE ROUTE

        if (pathName.startsWith("/students/course/")) {

            const course =
                pathName.split("/")[3];

            results = results.filter(
                student =>
                    student.course.toLowerCase() ===
                    course.toLowerCase()
            );
        }


        // COURSE QUERY

        if (query.course) {

            results = results.filter(
                student =>
                    student.course.toLowerCase() ===
                    query.course.toLowerCase()
            );
        }


        // MINIMUM MARKS

        if (query.minMarks !== undefined) {

            const minMarks =
                Number(query.minMarks);

            if (isNaN(minMarks)) {

                res.writeHead(400);

                res.end(
                    JSON.stringify({
                        error: "minMarks must be a number"
                    })
                );

                return;
            }


            results = results.filter(
                student =>
                    student.marks >= minMarks
            );
        }


        // SEARCH

        if (query.search) {

            const searchText =
                query.search.toLowerCase();

            results = results.filter(
                student =>
                    student.name
                        .toLowerCase()
                        .includes(searchText)
            );
        }


        // SORT

        if (query.sort) {

            if (
                query.sort !== "name" &&
                query.sort !== "marks"
            ) {

                res.writeHead(400);

                res.end(
                    JSON.stringify({
                        error:
                            "Invalid sort field. Use 'name' or 'marks'."
                    })
                );

                return;
            }


            const order =
                query.order || "asc";


            if (
                order !== "asc" &&
                order !== "desc"
            ) {

                res.writeHead(400);

                res.end(
                    JSON.stringify({
                        error:
                            "Invalid order. Use 'asc' or 'desc'."
                    })
                );

                return;
            }


            results.sort((a, b) => {

                let comparison;


                if (query.sort === "name") {

                    comparison =
                        a.name.localeCompare(b.name);

                } else {

                    comparison =
                        a.marks - b.marks;
                }


                return order === "desc"
                    ? -comparison
                    : comparison;

            });
        }


        res.writeHead(200);

        res.end(
            JSON.stringify(results)
        );

        return;
    }


    // ==========================================
    // ROUTE NOT FOUND
    // ==========================================

    res.writeHead(404, {
        "Content-Type": "application/json"
    });

    res.end(
        JSON.stringify({
            error: "Route not found"
        })
    );

});


server.listen(PORT, () => {

    console.log(
        `Server is running on http://localhost:${PORT}`
    );

});