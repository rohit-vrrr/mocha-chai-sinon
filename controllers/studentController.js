const axios = require('axios').default;

class StudentController {
    constructor() { }

    home() {
        let students = this.getAllStudents();
        return students;
    }

    getAllStudents() {
        return [{ name: 'Alice Brown', age: 20 }, { name: 'Bob White', age: 23 }, { name: 'Charlie Green', age: 21 }];
    }

    retrieveStudentByName(name) {
        const students = this.getAllStudents();
        return students.find(student => student.name === name);
    }

    finalMarks(total) {
        let internal = this.getInternalMarks(total);
        let external = this.getExternalMarks(total);
        let finalMarks = internal + external + 50;
        return finalMarks;
    }

    getInternalMarks(total) {
        return total + 30;
    }

    getExternalMarks(total) {
        return total + 20;
    }

    // For Additional Tests

    studentsListApi() {
        return new Promise((resolve, reject) => {
            setTimeout(() => resolve(this.getAllStudents()), 3000);
        });
    }

    pokeApi() {
        return new Promise((resolve, reject) => {
            axios.get('https://pokeapi.co/api/v2/pokemon/pikachu').then((resp) => {
                resolve(resp.data);
            }).catch((err) => reject(err));
        });
    }
}

module.exports = StudentController;
