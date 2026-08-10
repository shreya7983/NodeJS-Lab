# Node.js Lab Assignment - 03

## Student Details

**Name:** Shreya Kashyap  
**Scholar Number:** 23145028  
**Course:** BCA  
**Semester:** VII  
**Subject:** CS403NOD – Node.js  
**Lab Number:** 03  
**Date:** 10 August 2026  

## Practical Description

In this practical, I created a Student Directory API using Node.js and the HTTP module. I learned how to use route parameters to retrieve specific data from an array. I also used the `find()` and `filter()` methods to search and filter data. I created my own Books Directory API and handled not-found and invalid ID cases using appropriate status codes.

## Student Routes

| Route | Description |
|---|---|
| `/students` | Returns the complete list of students |
| `/students/1` | Returns student with ID 1 |
| `/students/2` | Returns student with ID 2 |
| `/students/99` | Returns "Student not found" |
| `/students/course/BCA` | Returns only students from the BCA course |
| `/students/abc` | Returns an error because the ID must be numeric |

## Books Routes

| Route      | Description                        |
|------------|------------------------------------|
| `/items`   | Returns the complete list of books |
| `/items/1` | Returns the book with ID 1         |
| `/items/2` | Returns the book with ID 2         |
| `/items/3` | Returns the book with ID 3         |
| `/items/99`| Returns "Item not found"           |

## req.url.split()

The `req.url.split('/')` method splits the URL into parts using `/` as the separator, allowing us to extract the ID from a URL such as `/students/2`.

## Files Included

- students-server.js
- students-output.png
- items-output.png
- README.md

## Problems Faced

None.