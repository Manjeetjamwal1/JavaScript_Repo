const canWalk = {
    walk() {
        console.log("Walking");
    }
};

const canEat = {
    eat() {
        console.log("Eating");
    }
};

class Person {}
Object.assign(Person.prototype, canWalk, canEat);

//Object.assign(Person.prototype, canWalk, canEat);

const p = new Person();

p.walk();
p.eat();