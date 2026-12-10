import request from 'supertest';
import mongoose from 'mongoose';
import Student from '../Model/StudentSchema.js';

describe('Student API Testing', () => {

    // Test database connection
    beforeAll(async () => {
        if (mongoose.connection.readyState === 0) {
            await mongoose.connect(process.env.MONGO_URI);
        }
    });

    // Clean test data after each test
    afterEach(async () => {
        await Student.deleteMany({
            email: { $regex: /@test\.com$/ }
        });
    });

    // Close database connection
    afterAll(async () => {
        await mongoose.connection.close();
    });

    // Test 1: Add student successfully
    test('Should add a student successfully', async () => {

        const studentData = {
            name: 'Test Student',
            rollNo: 'TEST101',
            email: 'student1@test.com',
            department: 'CCE',
            year: 3,
            phone: '9876543210'
        };

        const response = await request(app)
            .post('/api/student/add')
            .send(studentData);

        expect(response.status).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.message)
            .toBe('Student added successfully');

        expect(response.body.data.name)
            .toBe(studentData.name);
    });

    // Test 2: Reject missing student name
    test('Should reject student without name', async () => {

        const studentData = {
            rollNo: 'TEST102',
            email: 'student2@test.com',
            department: 'CCE',
            year: 3,
            phone: '9876543210'
        };

        const response = await request(app)
            .post('/api/student/add')
            .send(studentData);

        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);
    });

    // Test 3: Reject duplicate roll number
    test('Should reject duplicate roll number', async () => {

        const studentData = {
            name: 'First Student',
            rollNo: 'TEST103',
            email: 'student3@test.com',
            department: 'CCE',
            year: 3,
            phone: '9876543210'
        };

        await request(app)
            .post('/api/student/add')
            .send(studentData);

        const duplicateData = {
            ...studentData,
            name: 'Second Student',
            email: 'student4@test.com'
        };

        const response = await request(app)
            .post('/api/student/add')
            .send(duplicateData);

        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message)
            .toBe('Roll number or email already exists');
    });

});