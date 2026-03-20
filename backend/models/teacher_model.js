import mongoose from "mongoose";

const teacherSchema = new mongoose.schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        unique: true,
        select: false
    }
})

const teacherModel = mongoose.models.teacher || mongoose.model('teacher', teacherSchema);

export default teacherModel;