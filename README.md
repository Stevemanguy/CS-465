# Travlr Getaways Full Stack Web Application

## Project Overview

Travlr Getaways is a full stack web application created with the MEAN stack. The application includes a public customer-facing website for viewing travel packages and an Angular single-page application for administrators. Administrators can log in and manage trip 
information through create, read, update, and delete functions. MongoDB stores the trip and user data, while Express and Node.js provide the server and REST API. The final version also uses JSON Web Tokens to protect administrative endpoints.

## Architecture

The project uses two different approaches to frontend development. The customer-facing website uses Express, Handlebars templates, HTML, CSS, and JavaScript. Express routes send requests to controllers, and the controllers provide trip data to Handlebars views that are 
rendered as complete web pages. This approach is useful for displaying public travel information through a traditional server-rendered website.

The administrator interface is an Angular single-page application. Unlike the Express website, the Angular application loads one main page and updates individual components without reloading the entire browser page. Angular components display trip cards, login forms, 
and trip management forms. Services handle communication with the REST API, while Angular routing allows users to move between the trip listing, add, edit, and login screens. The SPA provides a smoother administrative experience because changes can be displayed 
immediately after an API request completes.

MongoDB was selected because the application uses data that works well as flexible JSON-like documents. Each trip contains fields such as a code, name, length, start date, resort, price, image, and description. MongoDB stores this information without requiring the 
rigid table structure used by a relational database. Mongoose provides schemas and validation while still allowing the application to work with JavaScript objects. This made MongoDB a practical choice for connecting the database to the Node.js and Express backend.

## Functionality

JSON and JavaScript are related, but they are not the same. JavaScript is a programming language that supports variables, functions, conditions, classes, and application logic. JSON is a text-based data format used to represent information through key-and-value pairs. 
JSON cannot contain functions or executable program logic. In this project, the REST API sends trip data from the Express backend to the frontend as JSON. Angular and the customer-facing website can then use that data to display information retrieved from MongoDB.

Several parts of the application were refactored during development. The original static travel page was changed into Handlebars templates so trip information could be rendered dynamically. Database access was moved into Mongoose models, while API request handling was 
separated into routes and controllers. The Angular application also used a TripData service so API calls did not need to be repeated inside every component. Authentication was placed in a separate service that stores the token, checks login status, and handles login and 
logout operations.

Reusable Angular components improved efficiency and consistency. The trip-card component provides one layout that can display any trip object passed into it. The trip-listing component can create multiple cards without duplicating the full HTML structure for every trip. 
The add and edit components reuse the same Trip model and TripData service. Reusable components make the application easier to maintain because a change to one component can update every place where that component is used.

## Testing

A REST API uses methods and endpoints to determine what operation should be performed. The GET method retrieves data, POST creates a new record, PUT updates an existing record, and DELETE removes a record. The `/api/trips` endpoint supports retrieving all trips and 
creating a trip. The `/api/trips/:tripCode` endpoint retrieves, updates, or deletes a specific trip based on its trip code. The application also includes `/api/register` and `/api/login` endpoints for user authentication.

I tested the API with Postman before connecting every operation to the Angular frontend. GET requests were used to confirm that the API returned trip data from MongoDB. POST, PUT, and DELETE requests were used to confirm that trip records could be created, changed, and 
removed. I also tested invalid requests and confirmed that the API returned appropriate error responses when required values were missing.

Security added another layer to the testing process. Passport checks the administrator’s email and password during login, and the server returns a JSON Web Token after successful authentication. The POST, PUT, and DELETE trip endpoints require that token through the 
Authorization header. A request without a token returned a 401 Unauthorized response, while the same request with a valid Bearer token reached the controller. The Angular application stores the token in local storage and adds it to protected API requests.

The frontend was tested by logging in and completing the full CRUD process. I added a temporary trip and confirmed that it appeared in the trip listing. I opened the edit screen, changed the resort information, and confirmed that the updated value appeared on the card. 
I then deleted the temporary trip and confirmed that it disappeared. I also logged out and verified that the Add Trip and Edit Trip controls were hidden and that protected Angular routes redirected back to the login page.

## Reflection

This course helped me understand how the different layers of a full stack application work together. Before this project, I had worked with individual programming concepts, but this application required me to connect a frontend, server, REST API, and database. I gained 
more experience with Node.js, Express, MongoDB, Mongoose, Handlebars, Angular, and TypeScript. I also learned how to organize a project with routes, controllers, models, views, services, and reusable components.

The security portion of the project gave me experience with password hashing, Passport authentication, JSON Web Tokens, protected API endpoints, and Angular route guards. Testing the application with Postman also improved my understanding of HTTP methods, status codes, 
request bodies, headers, and API responses. Debugging connection problems and correcting errors across the frontend and backend helped me become more comfortable following data through a full stack system.

These skills support my professional goal of working in software development. I now have a completed application that demonstrates database integration, API development, frontend development, authentication, testing, debugging, and version control. The project also 
gave me more experience using Git and GitHub to preserve development history through branches and commits. This work gives me a stronger portfolio example and makes me a more marketable candidate for entry-level software development positions.

