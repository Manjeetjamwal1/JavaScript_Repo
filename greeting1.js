class greeting1 {
    studentRecord(name, className, rollNo) {
        this.name = name;
        this.className = className;
        this.rollNo = rollNo;
    }
    displayDetails() {
        console.log("Name:", this.name);
        console.log("Class:", this.className);
        console.log("Roll No:", this.rollNo);
    }

}
class classRead {
    execute() {
        const obj = new greeting1();
        obj.studentRecord("John", "10th", 23);
        obj.displayDetails();
    }
}

const obj1 = new classRead();
obj1.execute();