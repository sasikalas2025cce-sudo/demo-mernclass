
import Student from '../Model/StudentSchema.js';
import logger from '../logger.js';

export const addStudent = async (req, res) => {

    try {

        const {
            name,
            rollNo,
            email,
            department,
            year,
            phone
        } = req.body;

        const student = new Student({
            name,
            rollNo,
            email,
            department,
            year,
            phone
        });

        const savedStudent = await student.save();

        logger.info(`Student ${name} added successfully`);

        res.status(201).json({
            success: true,
            message: 'Student added successfully',
            data: savedStudent
        });

    } catch (error) {

        logger.error(`Student insertion error: ${error.message}`);

        res.status(500).json({
            success: false,
            message: error.code === 11000
                ? 'Roll number or email already exists'
                : error.message
        });

    }

};
