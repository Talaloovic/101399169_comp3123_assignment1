const { Schema, model } = require('mongoose');

const userSchema = new Schema({
  username: String,
  email: String,
  password: String
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

module.exports = model('User', userSchema);

