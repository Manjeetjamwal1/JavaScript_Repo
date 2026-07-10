class Student {
    setdetails(n, a, g) {
        this.name = n;
        this.age = a;
        this.grade = g;
    }

    displaydetails() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Grade:", this.grade);
    }
}

let stu = new Student();
stu.setdetails("John", 20, "A" );
stu.displaydetails();