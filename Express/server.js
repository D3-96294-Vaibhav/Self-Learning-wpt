const express = require('express');
const sudentRouter = require('./routes/student');
const courseRouter = require('./routes/course')
const app = express();

app.use(express.json());
app.use('/', sudentRouter);
app.use('/course', courseRouter);

app.listen(4000, 'localhost', (req,res) => {
    console.log(`server has started on port 4000`);
})