const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const registrationRouter = require('./registration');
const loginRouter = require('./login');

app.use('/api/auth', registrationRouter);
app.use('/api/auth', loginRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
