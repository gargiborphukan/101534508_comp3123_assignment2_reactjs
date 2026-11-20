////----------------------------------------------------------------/////

//--COMP3123 Assignmnet 1 -Secure Employee Management REST API--//

Student: Gargi
ID : 101534508
Course: COMP 3123 - Backend Development
Assignment: Assignment 1 - Secure Employee Management REST API
**Project Description**

    this project is a secure RESTful backed API development for COMP3123 usning node.js, express.js, mongod and moongoose.
    the application will provide user auth, JWT authorizaion, employee
    CRUD operations, employee ownership,input validation,security protections,
    logging and health-chdck endpoints

**Technologies Used**
-Node.js, Express.JS,MongoDB,Moongoose
-JavaScript,Nodemon,dotenv, Docker, Helmet for HTTP security headers
JSON web token(JWT), Postman for API testing

**Features**
-User signup amd login
-Secure password hashing
-JWT based auth
-Employee CRUD operations
-User to Employee database relationships
-Authorization and employee ownership enforcement
-Request validation and error handling
-security headers and rate limiting
-Application logging
-Health-check endpoint


**Project Setup**
101534508_COMP3123_Assignment1/
|-config/
|   \-db.js
|-controllers/
|    \-employeecontrollers.js
|   \-login.js
|   \-usercontollers.js
|-middleware
|   \-auth.js
|-models
|   \-employee.js
|   \-user.js
|-postman
|-routes
|  \-employee.js
|  \-user.js
|-.env
|-.env.example
|-.gitgnore
|-pacakage-lock.json
|-pacakage.json
|-README.md
|-server.js

**Prerequisites**
Before running the application , install or configure:
-Node.js and npm
-Docker Desktop
-Git
-Postman

**Installation*8

1.	Clone the repository
-git clone<my_repo_URL> and use the cmd in  the terminal in the current working directory

2. Created the project as Node.js.it uses package.json to manage 
    dependencies and npm scripts

3. Express.js was installed as the backend framework = npm i express

4. Nodemon was installed as a development dependency = npm i --save-dev Nodemon
    It automatically restarts the Node.js server when files are changed durinf development.
    development script ="dev": "nodemon server.js"

5.  Server.js is the project entry file.Express app is intialized using 
    const express = require('express');

6.health check up endpoint was creted = GET/health
    the endpoint returns HTTP status 200 and confirms that the srever is running

7.  .gitignore file was created to preventsensitive/unnecessary files from committed to Github
        node_modules,env,logs are ignored

8. Mongoose was installed to allow the Node.js application to communicate
    with MongoDb (npm i mongoose). it will be used to create user and employee schemas and modes

9. MongoDb is being run locally using Docker.(docker run -d --name comp3123-mongodb -p 27017:27017 mongo)

10.dotenv was installed to load environmnet variables fro .env file.(npm install dotenv)

12. a datbase configuration file was created: congig/db.js. uses moongose to connect the application to MongoDB

13. under user.js imported moongoose and defined a schema for a user

14. installed bcrypt.hash() - hashes the test password was added to the user model

15. middleware directory was created which runs between receiving an HTTP request and sending it to the route controller.When a user tries to retrieve employee records, middleware checks whether the user has a valid JWT before allowing the request to continue.

16.Added const jwt = require('jsonwebtoken') which lets our application to create, sign and verify JWT tokens at the start of USERand LOGIN COntrollers along with AUTH/MIDLLEWARE file -
-User controller = creates a token  when a user successfully logs in using jwt.sign(){under POST LOGIN line 128}

continue****
////------------------------------------------------------------------------/////
//--COMP3123 Assignmnet 2 -Building A full stack MERN employee application--//

1.Log In to MongoDb Atlas.Connect to existing cluster.Browser collection->Create Database->name:comp3123_assignment2, collection name-users

2.Cluster -> Connect->Drivers(select the right lan and lib). and copy the link for mongo db URI string.

3.MongoDb Atlas ->Security->database Access(used AI to help in this step)

4.Created the file structure-Frontend(client side-react.js) and backend(node.js-mongo,express).Moved server.js, pacakge.json and pacakage-lock.json

5.Cheked oacakes that already exist.npm i cors(other were installed).it is needed to cros origin.cd backend folder

6.cd frotnend intasll npm create vite@latest.Port running at http://localhost:5173/

7.Deleted the contents of App.jsx under src folder

8.Install Tailwind CSS - npm install tailwindcss @tailwindcss/vite. Import the tailwaindcss plugin in vite.config under frontend folder and add taiwind next to react.Add import taiwingcss to inder.css file under src folder. run appl npm run dev from frontend folder as the docker file is not conf yet.

9.Second terminal - From backend-npm run dev.(http://localhost:3000/)

10 To navigate to pages insatll npm i react-router-dom

11./src/main.jsx- import { BrowserRouter } from 'react-router-dom' -> adding browserroyet tag in place of stricymode

12.Third Terminal -Git -Commiting the first setup(USED AI).I had older files in git status.

13.created folders under frontend/src- pages and components

14.fortend/src/pages - add edit employee, employee list with serach, login, not found, sign up, view employee details, layout.jsx

15.In vite react proh=ject we dont need import React form 'react' just to wrtie jsx.it autom atically adds what React needs to turn JSX into something it can display.

16.Frontend/src/app.jsx- import router from react router dom and adding under the app function.Add routes tag

17.Updated frontend/src/index.css with AI.

18.Modified the frotnend/src/page/layout file 

19.Cretaed a file under frontend/componet/loginform.jsx-mouted it to app.jsx.Mouted new route path for user and employee for login form.

20.Added import outlet in layout.jsx file and export default to layout


21.Webpage  to accessible.Nothing shows.

22.Updating the Login page.Added div to add the header section the portal list and a footer section.Changed the color of the login page.Imported  npm install lucide-react to input icons.added portal options for user and employee.Under poratal list adding a div and inside it poratal oprtion.map method with arrow fun to add the link tag from react router dom.

23.adding the login oprtions for user and employees in the loginform under frontend/components folder.

24.Installed axios. Testring the APIs in postman to confim that it works before building the employee lost.Checking if any problems comes form API or the react interface.The test were successful-singup endpoint created a test account and login endpoint accepted the registered credentials.Frontend/pages/employees.jsx.

25.Employee.jsx-Created the employee page using react & axios to request employees data from the backenend API.Used usestate to manage employee records,loading status and error messages.Used useEffect to intiiate the API reuest when thr component mounts.Added loading feedback and error handling for the request.

26.Component/loginform.jsx-adding axios login request.connected the Recat login form to the backend using Axios Post with identifier and passwrod.Added sessionStorage code to save the returned token for authenticqte request.

27.Update view employee details .jsx.added loading and error states, a search input and th employee-page layout.Added code to read the saved token and sent it in the Authorization header.Employee data assignmnet, card rendering and search filtering are still in progress

-------BACKEND-----
1.Updated validators/app to prepare the backend for request from react frontend.Added CORS conf before server.js atatches the routes



///------------TroubleShooting----------------///
1.Imported vite conf twice.App didnt run.Removed the duplicate import (Fixed)
2.Error starting backend.Duplicate express expression.deleted (Fixed)
3.error starting backend.Mongo confi and duplictae cmd in server.js(Fixed)
4.Index.css had some issues(Fixed)
5.frontend pages were not loading-Changed spelling of Route
6.User email and password works but the link between login.jsx and login poratk are not workingthe poratls are are not working."/"was missing form the poratl link in login.jsx
7.Fixed axios import, request method, login URL and form submit-handler connection.
8.Fixed 404 response - corrected the request 
9.Added missing token issue by connecting token storrage during login to the meployee request
10.Corrected bearer header.The authenticated employee request still needs final verifications