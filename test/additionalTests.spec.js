var sinon = require('sinon');
var chai = require('chai');
var chaiAsPromised = require('chai-as-promised').default;
let chaiHttp = require('chai-http').default;
var nock = require('nock');

var expect = chai.expect;
chai.use(chaiAsPromised);
chai.use(chaiHttp);

let server = require('../app');
var StudentController = require('../controllers/studentController');

describe('Additional Tests in StudentController', function () {
    let studentController;

    beforeEach(function () {
        studentController = new StudentController();
    });

    // PROMISE TESTS

    describe('Promise Tests', function () {
        it('METHOD 1: should check studentsListApi method returns a Promise', function (done) {
            this.timeout(5000); // Allow 7 seconds for the 5 second delay
            expect(studentController.studentsListApi()).to.be.an.instanceof(Promise);

            studentController.studentsListApi().then((students) => {
                expect(students).to.be.an('array').with.lengthOf(3);
                expect(students).to.eql(studentController.getAllStudents());
                done();
            });
        });

        it('METHOD 2: should check studentsListApi method returns a Promise', function () {
            this.timeout(5000); // Allow 7 seconds for the 5 second delay
            return expect(studentController.studentsListApi()).to.eventually.eql(studentController.getAllStudents());
        });
    });

    // NOCK TESTS

    describe('Nock Tests', function () {
        it('PokeAPI test', function () {
            let nockObj = { status: 'ok', statusCode: 200, data: { name: 'Pikachu' } };

            const nockScope = nock('https://pokeapi.co')
                .get('/api/v2/pokemon/pikachu')
                .reply(200, nockObj);

            return expect(studentController.pokeApi()).to.eventually.eql(nockObj);
        });
    });

    // CHAI-HTTP TESTS

    // describe('Chai-HTTP Tests', function () {
    //     it('Get all users', function (done) {
    //         chai.request(server)
    //             .get('/users')
    //             .end((err, res) => {
    //                 expect(res).to.have.status(200);
    //                 expect(res.body).to.be.an('array').with.lengthOf(3);
    //                 done();
    //             });
    //     });
    // });
});
