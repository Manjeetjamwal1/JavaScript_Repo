class Animal {
    animalproperty() {
        console.log("Animal  class");
    }
 }

class Dog extends Animal { 
    dogproperty() {
        console.log("Dog class");
    }
}

class Cat extends Animal { 
    catproperty() {
        console.log("Cat class");
    }
}
obj1=new Dog();
obj1.animalproperty();
obj1.dogproperty();

obj2=new Cat();
obj2.animalproperty();
obj2.catproperty();