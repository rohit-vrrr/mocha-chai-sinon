var sinon = require('sinon');
var chai = require('chai');
var expect = chai.expect;

var StudentController = require('../controllers/studentController');

describe('StudentController', function () {
    let studentController;

    beforeEach(function () {
        studentController = new StudentController();
    });

    it('should return all students', function () {
        const students = studentController.getAllStudents();
        expect(students).to.be.an('array').with.lengthOf(3);
    });

    it('should have correct properties for each student', function () {
        const students = studentController.getAllStudents();
        expect(students[0]).to.have.property('name', 'Alice Brown');
        expect(students[0]).to.have.property('age', 20);
        expect(students[1]).to.have.property('name', 'Bob White');
        expect(students[1]).to.have.property('age', 23);
        expect(students[2]).to.have.property('name', 'Charlie Green');
        expect(students[2]).to.have.property('age', 21);
    });

    // SINON SPY TESTS

    describe('Sinon Spy', function () {
        it('should spy on getAllStudents method', function () {
            const spy = sinon.spy(studentController, 'getAllStudents');
            studentController.home();
            expect(spy.calledOnce).to.be.true;
            spy.restore();
        });

        it('should spy on retrieveStudentByName method', function () {
            const spy = sinon.spy(studentController, 'retrieveStudentByName');
            const studentName = 'Bob White';
            const student = studentController.retrieveStudentByName(studentName);
            expect(spy.calledOnce).to.be.true;
            expect(spy.calledWith(studentName)).to.be.true;
            expect(student).to.have.property('name', studentName);
            expect(student).to.have.property('age', 23);
            spy.restore();
        });
    });

    // SINON STUB TESTS

    describe('Sinon Stub', function () {
        it('should stub getInternalMarks and getExternalMarks methods', function () {
            const internalStub = sinon.stub(studentController, 'getInternalMarks').returns(40);
            const externalStub = sinon.stub(studentController, 'getExternalMarks').returns(35);
            const finalMarks = studentController.finalMarks(100);
            expect(finalMarks).to.equal(125);
            internalStub.restore();
            externalStub.restore();
        });
    });

    // SINON MOCK TESTS

    describe('Sinon Mock', function () {
        it('should mock studentController methods', function () {
            const mock = sinon.mock(studentController);
            mock.expects('getInternalMarks').once().returns(45);
            mock.expects('getExternalMarks').once().returns(40);
            const finalMarks = studentController.finalMarks(100);
            expect(finalMarks).to.equal(135);
            mock.verify();
            mock.restore();
        });
    });
});
