const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  nama: { type: String, required: [true, 'nama wajib diisi'], trim: true, minlength: 2 },
  email: { type: String, required: [true, 'email wajib diisi'], unique: true, trim: true, lowercase: true },
  password: { type: String, required: [true, 'password wajib diisi'], minlength: 8, select: false },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
}, { timestamps: true });

userSchema.pre('save', async function hashPassword() {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toSafeObject = function toSafeObject() {
  return { id: this._id, nama: this.nama, email: this.email, role: this.role };
};

module.exports = mongoose.model('User', userSchema);
