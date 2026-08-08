//const http = require('http');

//const server = http.createServer(
  //  (req, res) => {
    //    res.writeHead(200, {
      //      'Content-Type': 'text/plain'
        //});
       // res.end('Hello World from Node.js!');
   // }
//);

//server.listen(3000, () =>{
  //  console.log('Server is not running...');
//});

const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {

    if (req.url === "/") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end(
`Welcome to Node.js

Name: Shreya Kashyap
Scholar Number: 23145028
Course: BCA`
        );

    }

    else if (req.url === "/about") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("Hello! My name is Shreya Kashyap. I am a BCA student interested in Web Development and AI.");

    }

    else if (req.url === "/college") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("College: Dev Sanskriti Vishwavidyalaya\nSemester: VII");

    }

    else if (req.url === "/profile") {

        const profile = {
            name: "Shreya Kashyap",
            scholarNumber: "23145028",
            course: "BCA",
            semester: "VII",
            college: "Dev Sanskriti Vishwavidyalaya"
        };
    
        res.writeHead(200, {
            "Content-Type": "application/json"
        });
    
        res.end(JSON.stringify(profile));
    
    }

    else {

        res.writeHead(404, {
            "Content-Type": "text/plain"
        });
    
        res.end("Page Not Found");
    
    }

});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});