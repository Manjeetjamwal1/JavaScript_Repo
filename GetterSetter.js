class student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    get studentName() {
        return this.name;
    }       
    set studentName(name) {
        this.name = name;
    }
    // get studentAge() {
    //     return this.age;
    // }           
    // set studentAge(age) {
    //     this.age = age;
    // }
}
const stu=new student("John", 20);
console.log("Name:", stu.studentName);
console.log("Age:", stu.studentAge);