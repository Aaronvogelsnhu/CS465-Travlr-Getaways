# CS 465 Full Stack Development

## Architecture

In this course, I worked with different types of frontend development including Express HTML, JavaScript, and an Angular single-page application. The Express customer-facing website used Handlebars templates to create pages on the server and then send the completed page to the browser. JavaScript was used to add functionality and work with data throughout the application. The Angular SPA was different because most of the application ran in the browser. Instead of loading a completely new page each time, Angular updated individual components. This worked well for the administrator side because it allowed the user to add, edit, and delete trips while staying in the same application.

The backend used MongoDB, which is a NoSQL database. MongoDB worked well with this project because the trip information could be stored as documents instead of traditional rows and tables. The document structure also works well with JSON and JavaScript, which made it easier to move data between MongoDB, the API, and the frontend. MongoDB also gives more flexibility when the structure of the data needs to change.

## Functionality

JavaScript is used to make the application work, while JSON is mainly used to move data between different parts of the application. In this project, JSON allowed the frontend and backend to share information in a format that both could use. For example, when trip data was requested from the API, it was sent back as JSON and then displayed on the frontend.

There were several times during the project where code was refactored. One example was moving repeated parts of the customer website into reusable Handlebars partials instead of having the same code on every page. The Angular administrator application also used reusable components for things such as the trip listing, trip cards, navigation, and trip forms. Reusable components reduce duplicate code and make changes easier because the same component can be used in different areas of the application. It also helps keep the application more organized.

## Testing

Testing the API helped me better understand methods, endpoints, and how the different parts of a full stack application communicate. HTTP methods tell the API what type of action is being requested. For example, GET retrieves information, POST creates information, PUT updates information, and DELETE removes information. Endpoints are the specific API routes where those requests are sent. I tested API requests to make sure the application was communicating with MongoDB and returning the expected results.

Security added another layer to the testing process. The administrator side required a user to log in before accessing protected features. Authentication helped make sure that someone who was not logged in could not use the administrator functions. I tested the login and logout process along with the administrator functions after logging in. I also used Postman to test API requests and confirm that the server was responding correctly. Testing the frontend and API together was important because a problem could come from the Angular application, the API route, authentication, or the database.

## Reflection

This course helped me understand how the different parts of a full stack application work together instead of looking at frontend and backend development as completely separate areas. Before this project, I had worked with several of these technologies individually, but building Travlr Getaways gave me more experience connecting a frontend, API, server, and database into one application.

I gained more experience with Angular, Express, Node.js, MongoDB, REST APIs, JSON, authentication, and testing API endpoints. I also learned more about reusable components and organizing a larger application. One of the biggest things I gained from this course was experience troubleshooting problems between several different parts of an application. These skills will help me become a more marketable candidate because I now have a completed full stack project that demonstrates both frontend and backend development as part of my GitHub portfolio.