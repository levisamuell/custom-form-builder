const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const QuestionSchema = new Schema({
  type: {type: String, enum: ['Categorize','Cloze','Comprehension'], required: true},
  title: String,
  imageBase64: String,
  meta: Schema.Types.Mixed // store question-specific metadata like categories/options, cloze text etc.
});

const FormSchema = new Schema({
  title: {type: String, required: true},
  headerImageBase64: String,
  questions: [QuestionSchema],
  createdAt: {type: Date, default: Date.now}
});

module.exports = mongoose.model('Form', FormSchema);
