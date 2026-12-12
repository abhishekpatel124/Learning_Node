import express from 'express';

const app = express();

app.get('/', (req, res) => {
    res.send('Hello World');
});

const notes=[]
app.use(express.json());
app.post('/notes' ,(req, res) => {
//    console.log(req.body);

notes.push(req.body);
 res.status(201).json({message: 'Note added successfully', notes});
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});