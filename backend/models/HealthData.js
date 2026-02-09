const mongoose = require('mongoose');

const healthDataSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    heartRate: { type: Number, required: true },
    steps: { type: Number, required: true },
    sleepHours: { type: Number, required: true },
    cognitiveIndex: { type: Number, default: 0 },
    speechScore: { type: Number, default: 0 },
    activityLevel: { type: String, enum: ['Low', 'Moderate', 'High'], required: true },
    date: { type: Date, default: Date.now },
}, {
    timestamps: true,
});

const HealthData = mongoose.model('HealthData', healthDataSchema);

module.exports = HealthData;
