var chai = require('chai');
var assert = chai.assert;
var should = chai.should();
var expect = chai.expect;


describe('UserController', function () {

    // ASSERTION TESTS

    describe('Assert Tests', function () {
        let userObject = [{ name: 'John Doe', age: 30 }, { name: 'Jane Smith', age: 25 }, { name: 'Emily Johnson', age: 22 }];

        it('should check if it returns an array of users with correct properties', function () {
            assert.isArray(userObject, 'userObject is an array');
            assert.lengthOf(userObject, 3, 'userObject has three users');
            assert.property(userObject[0], 'name', 'first user has a name property');
            assert.property(userObject[0], 'age', 'first user has an age property');
        });

        it('should check if the first user is John Doe', function () {
            assert.equal(userObject[0].name, 'John Doe', 'first user is John Doe');
        });
    });


    // SHOULD TESTS

    describe('Should Tests', function () {
        let userObject = [{ name: 'John Doe', age: 30 }, { name: 'Jane Smith', age: 25 }, { name: 'Emily Johnson', age: 22 }];

        it('should check if it returns an array of users with correct properties', function () {
            userObject.should.be.an('array').with.lengthOf(3);
            userObject[0].should.have.property('name');
            userObject[0].should.have.property('age');
        });

        it('should check if the first user is John Doe', function () {
            userObject[0].name.should.equal('John Doe');
        });
    });


    // EXPECT TESTS

    describe('Expect Tests', function () {
        let userObject = [{ name: 'John Doe', age: 30 }, { name: 'Jane Smith', age: 25 }, { name: 'Emily Johnson', age: 22 }];

        it('should check if it returns an array of users with correct properties', function () {
            expect(userObject).to.be.an('array').with.lengthOf(3);
            expect(userObject[0]).to.have.property('name');
            expect(userObject[0]).to.have.property('age');
        });

        it('should check if the first user is John Doe', function () {
            expect(userObject[0].name).to.equal('John Doe');
        });
    });
});
