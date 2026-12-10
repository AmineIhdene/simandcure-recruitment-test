const express = require('express');
const cors = require('cors');
const usersRouter = require('./routes/users.routes');

const app = express();
const port = 3000;

app.use(cors());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/users', usersRouter);

app.listen(port, () => {
  console.log(`[Index] App listening at http://localhost:${port}`);
});
