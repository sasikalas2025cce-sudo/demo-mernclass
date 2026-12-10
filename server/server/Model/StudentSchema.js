
import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    rollNo: {
        type: String,
        required: true,
        unique: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    department: {
        type: String,
        required: true
    },

    year: {
        type: Number,
        required: true
    },

    phone: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

const Student = mongoose.model('Student', studentSchema);

export default Student;
