export class Exam {
    constructor(weight, correctAnswers) {
        this.weight = weight;
        this.correctAnswers = correctAnswers;
        this.studentsAnswers = [];
        this.grades = []
    }
    add(answer) {
        this.studentsAnswers.push(answer);
        let nota = 0;

        for (let i = 0; i < answer.length; i++) {
            if (answer[i] === this.correctAnswers[i]) {
                nota += this.weight[i]; 
            }
        }
        this.grades.push(nota);
        this.grades.sort((a, b) => a - b);
    }
    avg() {
        const somaTotal = this.grades.reduce((total, atual) => total + atual, 0);
        const resultado = somaTotal/this.grades.length;
        return resultado;
    }
    min(count) {
        const menores = this.grades.slice(0, count);
        return menores;
    }

    max(count) {
        const maiores = this.grades.slice(this.grades.length - count, this.grades.length);
        return maiores;
    }

    lt(limit) {
        const menoresQue = this.grades.filter((nota) => nota < limit);
        return menoresQue;
    }

    gt(limit) {
        const maioresQue = this.grades.filter((nota) => nota > limit);
        return maioresQue;
    }
}

const pw2 = new Exam([2, 4, 4], ['a', 'd', 'b']);

pw2.add(['b', 'b', 'b']); // 4
pw2.add(['b', 'c', 'a']); // 0
pw2.add(['c', 'c', 'c']); // 0
pw2.add(['b', 'b', 'b']); // 4
pw2.add(['a', 'a', 'a']); // 2
pw2.add(['a', 'd', 'b']); // 10
pw2.add(['a', 'a', 'b']); // 6
pw2.add(['a', 'd', 'a']); // 6
pw2.add(['c', 'd', 'b']); // 8
pw2.add(['a', 'd', 'a']); // 6

// Média das notas
console.log("media: ", pw2.avg()); // 4.6

// Vetor com três menores notas
console.log("três menores notas: ", pw2.min(3)); // [0, 0, 2]

// Vetor com cinco maiores notas
console.log("cinco maiores notas: ", pw2.max(5)); // [6, 6, 6, 8, 10]

// Vetor com todas as notas menores do que 5,0
console.log("notas menores que 5: ", pw2.lt(5)); // [0, 0, 2, 4, 4]

// Vetor com todas as notas maiores do que 7,0
console.log("notas maiores que 7: ", pw2.gt(7)); // [8, 10]