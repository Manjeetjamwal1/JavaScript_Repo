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
class Puppy extends Dog {
    puppyproperty() {
        console.log("Puppy class");
    }
}
obj=new Puppy();
obj.animalproperty();
obj.dogproperty();
obj.puppyproperty();