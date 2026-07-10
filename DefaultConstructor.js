class color{
    constructor() {
        this.name = "red";
        this.type = "primary";
    }
    displayColor() {
        console.log("Color Name:", this.name);
        console.log("Color Type:", this.type);
    }
}
obj=new color();
obj.displayColor();
