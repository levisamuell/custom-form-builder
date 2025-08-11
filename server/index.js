require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const formsRouter = require('./routes/forms');

const app = express();
app.use(cors({origin:true}));
app.use(express.json({limit: '10mb'}));

app.use('/api/forms', formsRouter);

const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/custom_form_builder';

mongoose.connect(MONGO, {useNewUrlParser:true, useUnifiedTopology:true})
  .then(()=> {
    console.log('MongoDB connected');
    app.listen(PORT, ()=> console.log('Server started on port', PORT));
  })
  .catch(err => {
    console.error('MongoDB connection error', err);
  });
