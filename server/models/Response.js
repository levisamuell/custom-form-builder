const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const AnswerSchema = new Schema({
  questionId: Schema.Types.ObjectId,
  response: Schema.Types.Mixed
});

const ResponseSchema = new Schema({
  formId: {type: Schema.Types.ObjectId, ref: 'Form'},
  answers: [AnswerSchema],
  submittedAt: {type: Date, default: Date.now}
});

module.exports = mongoose.model('Response', ResponseSchema);
