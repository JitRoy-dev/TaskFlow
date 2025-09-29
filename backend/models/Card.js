const mongoose = require('mongoose');

const CardSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    list: { type: mongoose.Schema.Types.ObjectId, ref: 'List', required: true },
    position: { type: Number, required: true },
    dueDate: { type: Date },
    labels: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Card', CardSchema);