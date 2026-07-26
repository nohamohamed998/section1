class Person {
    #email;
    #id;

    constructor(name, email, id) {
        this.name = name;
        this.email = email;
        this.id = id;
    }

    set email(value) {
        if (value.includes("@")) {
            this.#email = value;
        } else {
            console.log("Invalid Email");
        }
    }

    get email() {
        return this.#email;
    }

    set id(value) {
        if (value > 0) {
            this.#id = value;
        } else {
            console.log("Invalid ID");
        }
    }

    get id() {
        return this.#id;
    }

    describeRole() {
        console.log("School Member");
    }
}

class Principal extends Person {
    constructor(name, email, id) {
        super(name, email, id);
        this.members = [];
    }

    addMember(member) {
        this.members.push(member);
    }

    removeMember(name) {
        this.members = this.members.filter(member => member.name != name);
    }

    listMembers() {
        console.log(this.members);
    }

    describeRole() {
        console.log("I am the Principal");
    }
}

class Teacher extends Person {
    constructor(name, email, id, subject) {
        super(name, email, id);
        this.subject = subject;
        this.grades = [];
    }

    gradeStudent(student, grade) {
        this.grades.push({ student, grade });
    }

    listGrades() {
        console.log(this.grades);
    }

    describeRole() {
        console.log("I am a Teacher");
    }
}

class Student extends Person {
    constructor(name, email, id) {
        super(name, email, id);
        this.subjects = [];
    }

    enroll(subject) {
        this.subjects.push(subject);
    }

    viewSubjects() {
        console.log(this.subjects);
    }

    describeRole() {
        console.log("I am a Student");
    }
}

let principal = new Principal("Ali", "ali@gmail.com", 1);

let teacher = new Teacher("Sara", "sara@gmail.com", 2, "JavaScript");

let student = new Student("Noha", "noha@gmail.com", 3);

principal.addMember(teacher);
principal.addMember(student);

principal.listMembers();

teacher.gradeStudent("Noha", 95);
teacher.listGrades();

student.enroll("JavaScript");
student.enroll("HTML");
student.viewSubjects();

let members = [principal, teacher, student];

for (let member of members) {
    member.describeRole();
}