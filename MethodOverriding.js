class Animal {
    sound() {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    sound() {
        super.sound(); // Call the parent class method
        console.log("Dog barks");
    }
}

const obj = new Dog();
obj.sound();