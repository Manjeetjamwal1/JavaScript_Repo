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
obj=new Dog();
obj.animalproperty();
obj.dogproperty();