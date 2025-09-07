const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true }
}, { timestamps: true });

UserSchema.statics.createFromPassword = async function(username, password) {
  const saltRounds = 10;
  const hash = await bcrypt.hash(password, saltRounds);
  return this.create({ username, passwordHash: hash });
};

UserSchema.methods.comparePassword = function(password) {
  return bcrypt.compare(password, this.passwordHash);
};

module.exports = mongoose.model('User', UserSchema);
