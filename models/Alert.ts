import mongoose, { Schema, model, models } from 'mongoose';

const AlertSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  severity: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  date: { type: Date, default: Date.now },
});

export const Alert = models.Alert || model('Alert', AlertSchema);