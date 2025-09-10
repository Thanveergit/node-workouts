// const os=require("os");

// console.log(os.type())
// console.log(os.platform())


// const car={
//      brand:'bmw',
//      year:'2002'
// cls

// console.log(car)
// exports.car=car
// const { log } = require('console')
// console.log(__filename);
// console.log(__dirname);
// const path =require('path')
// console.log(path)

// const fs=require('fs')
// console.log(fs);


// const express=require('express')
// const app = express();
// app.get('/',(req,res)=>{
//       res.send('home')
// })
// app.get('/contact',(req,res)=>{
//       res.send('contact')
// })
// const port=process.env.PORT ||3000
// app.listen(port,()=>{console.log(`Listening to server on http://localhost:${port}`)})

// app.listen(port,()=>{
//       console.log(`Listening to server on http://localhost:${port}`)});



// creating http server in //

// const http = require('http');


// const port = 3000;

// const server = http.createServer((req, res) => {
//     res.end('Hello, World!\n');
// });

// server.listen(port,  () => {
//     console.log(`Server running at http://localhost:${port}`);
// });

//    creating express server//

// // Import the express module
// const express = require('express');

// // Create an instance of an Express application
// const app = express();

// // Define a port to run the server on
// const port = process.env.port ||3000;

// // Define a route handler for the default home page
// app.get('/', (req, res) => {
//   res.send('Hello, World!');
// });


// // Start the server and listen on the specified port
// app.listen(port, () => {
//   console.log(`Server is running on http://localhost:${port}`);
// });

// const os = require('os');
// const cpus = os.cpus();
// console.log(`Number of CPUs: ${cpus.length}`);
// console.log(`CPU Model: ${cpus[0].model}`);



// const os = require('os');
// console.log(`Total Memory: ${os.totalmem()} bytes`);
// console.log(`Free Memory: ${os.freemem()} bytes`);


// const os = require('os');
// const userInfo = os.userInfo();
// console.log(`Username: ${userInfo.username}`);
// console.log(`User ID: ${userInfo.uid}`);
// console.log(`Home Directory: ${userInfo.homedir}`);



// const os = require('os');
// const networkInterfaces = os.networkInterfaces();
// console.log(networkInterfaces);



// const express = require('express');
// const app = express();

// // Application-level middleware
// app.use((req, res, next) => {
//   console.log('Time:', Date.now());
//   next();
// });

// // Built-in middleware for serving static files
// app.use(express.static('public'));

// // Route-specific middleware
// app.get('/user/:id', (req, res, next) => {
//   console.log('Request Type:', req.method);
//   next();
// }, (req, res, next) => {
//   res.send('USER');
// });

// // Error-handling middleware
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).send('Something broke!');
// });
// const port=3000
// app.listen(port ,() => {
//   console.log(`Server is running on http://localhost:${port}`);
// });


// const moment = require('moment');
// const formattedDate = moment().format('MMMM Do YYYY, h:mm:ss a');
// console.log('Formatted Date (moment.js):', formattedDate);




// const express = require('express');
// const app = express();
// const port = 3000;

// // Middleware function
// app.use((req, res, next) =>{
//   console.log('Time:', Date.now());
//   next();
// })

// // Use middleware globally


// app.get('/', (req, res) => {
//   res.send('Hello, World!');
// });

// app.listen(port, () => {
//   console.log(`Server is running on http://localhost:${port}`);
// });


// const http = require('http');


// const port = 3000;

// const server = http.createServer((req, res) => {
//     res.end('Hello, World!\n');
// });

// server.listen(port,  () => {
//     console.log(`Server running at http://localhost:${port}`);
// });






// const express = require('express');
// const bodyParser = require('body-parser');
// const app = express();
// const port = 3000;

// // Middleware to parse JSON bodies
// app.use(bodyParser.json());

// // Middleware to parse URL-encoded bodies
// app.use(bodyParser.urlencoded({ extended: true }));

// app.post('/submit', (req, res) => {
//   // Access the parsed data from req.body
//   console.log(req.body);
//   res.send('Data received');
// });

// app.listen(port, () => {
//   console.log(`Server is running on http://localhost:${port}`);
// });







// const express=require('express');
// const app = express();

// // Define a port to run the server on


// // Define a route handler for the default home page
// app.get('/', (req, res) => {
//   res.send('Hello, World!');
// });


// // Start the server and listen on the specified port
// app.listen(3000, () => {
//   console.log(`Server is running on http://localhost:3000`);
// });






// const express=require('express')
// const app=express();

// const port=3000;

// app.get('/:num',(req,res)=>{
//   if(req.params.num%2==0){
//     res.send('is even ')
//   }
//   else{
//     res.send('is not even')
//   }
//   // res.send('hello world')
// })
// app.listen (port,()=>{
//   console.log(`server runnig on http://localhost:${port}`)
//  })




// const cluster = require('cluster');
// const http = require('http');
// const numCPUs = require('os').cpus().length; // Get the number of CPU cores

// if (cluster.isMaster) {
//   // Master process
//   console.log(`Master ${process.pid} is running`);

//   // Fork workers for each CPU core
//   for (let i = 0; i < numCPUs; i++) {
//     cluster.fork();
//   }

//   // Handle worker process events
//   cluster.on('exit', (worker, code, signal) => {
//     console.log(`Worker ${worker.process.pid} died`);
//   });
// } else {
//   // Child process
//   console.log(`Worker ${process.pid} started`);

//   // Create an HTTP server in each child process
//   http.createServer((req, res) => {
//     res.writeHead(200);
//     res.end('Hello, Node.js!');
//   }).listen(8000);

//   console.log(`Worker ${process.pid} is listening on port 8000`);
// }


// const express=require('express')
// const app=express();


// app.get('/',(req,res)=>{
//   res.send('hello world');
// })


// app.listen(3000,()=>{
//   console.log(`server running on http://localhost:${3000}`)
// })



// const fs = require('fs');

// fs.readFile('file.txt', 'utf8', (err, data) => {
//   if (err) {
//     console.error('Error reading file:', err);
//     return;
//   }
//   console.log('File content:', data);
// });


// const { Worker } = require('worker_threads');

// const worker = new Worker(`
//   const { parentPort } = require('worker_threads');
//   let count = 0;
//   for (let i = 0; i < 1e9; i++) count++;
//   parentPort.postMessage(count);
// `, { eval: true });

// worker.on('message', (message) => {
//   console.log(`Count: ${message}`);
// });


// const fetchData = () => {
//      return new Promise((resolve, reject) => {
//        setTimeout(() => {
//          resolve('Data fetched successfully');
//        }, 1000);
//      });
//    };
   
//    async function getData() {
//      try {
//        const result = await fetchData();
//        console.log(result);
//      } catch (error) {
//        console.error(error);
//      }
//    }
   
//    getData();


//event emitter

// const EventEmitter = require('events');

// const myEmitter = new EventEmitter();

// // Add an event listener
// myEmitter.on('customEvent', (arg) => {
//   console.log('Event triggered with argument:', arg);
// });

// // Emit the event
// myEmitter.emit('customEvent', 'Hello, world!');




// const fs = require('fs');
// const readableStream = fs.createReadStream('example.txt');



// const fs = require('fs');
// const writableStream = fs.createWriteStream('output.txt');



// const fs = require('fs');

// const readableStream = fs.createReadStream('input.txt');
// const writableStream = fs.createWriteStream('output.txt');

// readableStream.on('data', (chunk) => {
//   writableStream.write(chunk);
// });

// readableStream.on('end', () => {
//   writableStream.end();
// });





// const { Transform } = require('stream');

// // Define a custom Transform stream
// const uppercaseTransform = new Transform({
//   transform(chunk, encoding, callback) {
//     // Convert the chunk to uppercase
//     const transformedChunk = chunk.toString().toUpperCase();
//     // Push the transformed data to the writable side
//     this.push(transformedChunk);
//     // Call the callback to indicate that transformation is complete for this chunk
//     callback();
//   }
// });

// // Create a readable stream (source)
// const readableStream = /* ... */;

// // Create a writable stream (destination)
// const writableStream = /* ... */;

// // Pipe the data from the source through the transform stream to the destination
// readableStream.pipe(uppercaseTransform).pipe(writableStream);


// console.log(process.argv);


// const os = require('os');
// console.log(`Platform: ${os.platform()}`);
// console.log(`OS Release: ${os.release()}`);



// const DB_URL=my-database-url
// const DB_USER=my-username
// const DB_PASSWORD=my-password


// const dotenv = require('dotenv');
// dotenv.config(); // Load the variables from .env

// const dbUrl = process.env.DB_URL;
// const dbUser = process.env.DB_USER;
// const dbPassword = process.env.DB_PASSWORD;



// const EventEmitter = require('events');

// // Create a custom event emitter
// const customEmitter = new EventEmitter();

// // Define a custom event and its handler
// customEmitter.on('myCustomEvent', (data) => {
//   console.log('Custom event received with data:', data.message);
// });

// // Emit the custom event with data
// customEmitter.emit('myCustomEvent', { message: 'Hello from custom event!' });


//finding sum using query params

// const express=require('express');
// const app=express();

// app.get('/sum',(req,res)=>{
//   const {num1,num2}=req.query;

//   const nums1=parseInt(num1)
//   const nums2=parseInt(num2)
//   const sum=nums1+nums2
//   res.send(` ${sum}`)
// })
// app.listen(3000,()=>{
//   console.log(`server is running on http://localhost:${3000}`)
// })




// const http=require('http');

// const server =http.createServer((req,res)=>{
//      res.end('hello world')
// })
// server.listen(3000,()=>{
//      console.log(`server is running on http://localhost:${3000}`)
// })



//writing current date and time to a file using fs module

// const fs = require('fs');

// // Get the current date and time
// const currentDate = new Date();
// const formattedDate = currentDate.toISOString();

// // Define the file path
// // const filePath = 'currentDateTime.txt';

// // Write the current date and time to the file
// fs.writeFile('currentDateTime.txt', formattedDate, (err) => {
//   if (err) {
//     console.error('Error writing to file', err);
//   } else {
//     console.log('Date and time written to file successfully');
//   }
// });


//getting query params in middleware    

// const express = require('express');
// const app = express();


// // Apply the middleware to a route
// app.get('/example', (req, res) => {

//   console.log('Query Params:', req.query)

//   res.send('Check your console for the query parameters!');
// });

// // Start the server
// const PORT = 3000;
// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });




// const express=require('express')
// const app=express();

// const port=3000;

// app.get('/:num',(req,res)=>{
//   if(req.params.num%2==0){
//     res.send('is even ')
//   }
//   else{
//     res.send('is not even')
//   }
//   // res.send('hello world')
// })
// app.listen (port,()=>{
//   console.log(`server runnig on http://localhost:${port}`)
//  })


//res.writeHead()


// const http = require('http');

// const server = http.createServer((req, res) => {
//   // Set the status code and headers
//   res.writeHead(200, {
//     'Content-Type': 'text/plain',
//     'Custom-Header': 'custom-value'
//   });

//   // Write the response body
//   res.end('Hello, World!\n');
// });

// server.listen(3000, () => {
//      console.log(`server runnig on http://localhost:${3000}`)
// });


//rotuting in http server

// const http = require('http');

// const server = http.createServer((req, res) => {
//   // Extract the URL and method from the request
//   const { url, method } = req;

//   // Home route
//   if (url === '/' && method === 'GET') {
//     res.writeHead(200, { 'Content-Type': 'text/html' });
//     res.end('<h1>Home Page</h1>');
//   }
//   // About route
//   else if (url === '/about' && method === 'GET') {
//     res.writeHead(200, { 'Content-Type': 'text/html' });
//     res.end('<h1>About Page</h1>');
//   }
//   // 404 Not Found route
//   else {
//     res.writeHead(404, { 'Content-Type': 'text/html' });
//     res.end('<h1>404 Not Found</h1>');
//   }
// });

// server.listen(3000, () => {
//      console.log(`server runnig on http://localhost:${3000}`)
// });



// const express = require('express');
// const app = express();

// app.get('/', (req, res) => {
//   // Access all request headers
//   console.log(req.headers);

//   // Access a specific header
//   const userAgent = req.get('User-Agent');
//   console.log('User-Agent:', userAgent);

//   res.send('Check the console for headers');
// });

// app.listen(3000, () => {
//   console.log(`Server is running on http://localhost:${3000}`);
// });



// const express = require('express');
// const app = express();

// // Define a route with a URL parameter 'id'
// app.get('/users/:id', (req, res) => {
//     const userId = req.params.id; // Accessing the URL parameter 'id'
//     res.send(`User ID: ${userId}`);
// });

// // Define a route with multiple URL parameters 'userId' and 'postId'
// app.get('/users/:userId/posts/:postId', (req, res) => {
//     const userId = req.params.userId; // Accessing the URL parameter 'userId'
//     const postId = req.params.postId; // Accessing the URL parameter 'postId'
//     res.send(`User ID: ${userId}, Post ID: ${postId}`);
// });

// app.listen(3000, () => {
//      console.log(`Server is running on http://localhost:${3000}`);
// });


// const express=require('express')
// const app=express()


// app.get('/home/:id',(req,res)=>{
//      const cost=req.params.id
//      res.send(cost)
// }).listen(3000,()=>{
//      console.log(`Server is running on http://localhost:${3000}`);
// })


// const express = require('express');
// const app = express();

// app.get('/', (req, res) => {
//     // Request headers access cheyyunnu
//     const userAgent = req.headers['user-agent'];
//     res.send(`User-Agent: ${userAgent}`);
// });

// app.listen(3000, () => {
//      console.log(`Server is running on http://localhost:${3000}`);
// });



// const express = require('express');
// const app = express();

// app.get('/', (req, res) => {
//     // Response headers set cheyyunnu
//     res.setHeader('Content-Type', 'text/plain');
//     res.setHeader('Cache-Control', 'no-cache');
    
//     // Response send cheyyunnu
//     res.send('Hello, world!');
// });

// app.listen(3000, () => {
//      console.log(`Server is running on http://localhost:${3000}`);
// });




// const fs = require('fs');

// const dataToWrite = 'This is some data to write to a file.';

// // Write to a file asynchronously
// fs.writeFile('example.txt', dataToWrite, 'utf8', (error) => {
//   if (error) {
//     console.error('Error writing to the file:', error);
//     return;
//   }

//   console.log('Data has been written to output.txt');
// });

// console.log(process.argv)



//-------write even numbers into a file-------// 

// const fs = require('fs');
// const filePath = 'even_numbers.txt';
// const writableStream = fs.createWriteStream(filePath);
// for (let i = 0; i <= 10; i += 2) {
//   writableStream.write(`${i}\n`); 
// }
// writableStream.end(() => {
//   console.log(`Even numbers from 0 to 100 have been written to ${filePath}`);
// });



//----------writing hostname to a file----------//

// const os=require('os')
// const fs=require('fs')
// const { error } = require('console')
// const { errorMonitor } = require('events')

// const hostname=os.hostname()


// fs.writeFile('example.txt',hostname,(error)=>{
//   if(error){
//     console.log(error)
//   }
// })


//-------- middlewere to print all parameters --------//

// const express=require('express')
// const app=express()

// app.get('/users/:id',(req,res)=>{
//   res.send("user details")
//   console.log(req.query)
//   console.log(req.params)
// }).listen(3000,()=>{
//   console.log(`server is running on http://localhost:${3000}`)
// })









// const fs = require('fs');

// fs.unlink('example.txt', (err) => {
//     if (err) {
//         console.error('Failed to delete the file:', err);
//     } else {
//         console.log('File deleted successfully');
//     }
// });



//---------fs.stat----------//

// const fs = require('fs');

// fs.stat('example.txt', (err, stats) => {
//     if (err) {
//         console.error('File not found');
//         return;
//     }

//     console.log(`Is file: ${stats.isFile()}`);
//     console.log(`Is directory: ${stats.isDirectory()}`);
//     console.log(`File size: ${stats.size} bytes`);
//     console.log(`Created on: ${stats.ctime}`);
//     console.log(`Last modified: ${stats.mtime}`);
// });




// const fs=require('fs')

// const path="./input.js"
// if(fs.existsSync(path)){
//      console.log("unde")
// }else{
//      console.log("illa")
// }



// const fs = require('fs');


// const readableStream = fs.createReadStream('input.txt');

// readableStream.on('data', (chunk) => {
  
//     console.log(chunk.toString()); 
// });

// readableStream.on('end', () => {
//     console.log('Reading finished.');
// });







// const fs=require("fs")

// const date= new Date()
// fs.writeFile("input.txt",date.toString(),(error)=>{
//     if(error){
//         console.log(error)
//     }
//     else{
//         console.log("complete")
//     }
// })
// console.log(fs)
