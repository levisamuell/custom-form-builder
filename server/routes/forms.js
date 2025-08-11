const express = require('express');
const router = express.Router();
const Form = require('../models/Form');
const Response = require('../models/Response');

// create a form
router.post('/', async (req, res) => {
  try {
    const form = new Form(req.body);
    await form.save();
    res.json(form);
  } catch (err) {
    res.status(500).json({error: err.message});
  }
});

// get a form
router.get('/:id', async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) return res.status(404).json({error: 'Form not found'});
    res.json(form);
  } catch (err) {
    res.status(500).json({error: err.message});
  }
});

// save a response
router.post('/:id/responses', async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) return res.status(404).json({error: 'Form not found'});
    const response = new Response({
      formId: form._id,
      answers: req.body.answers
    });
    await response.save();
    res.json({ok:true, response});
  } catch (err) {
    res.status(500).json({error: err.message});
  }
});

// list responses (for a form)
router.get('/:id/responses', async (req, res) => {
  try {
    const responses = await Response.find({formId: req.params.id});
    res.json(responses);
  } catch (err) {
    res.status(500).json({error: err.message});
  }
});

module.exports = router;
