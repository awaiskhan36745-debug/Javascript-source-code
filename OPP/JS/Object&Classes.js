class awais{
    running(){
        console.log("awais is running");
        
    }
    cycling(){
        console.log("awais is cycling");
        
    }
    shouting(){
        console.log("awais is shouting");
        
    }
    study(standerd){
        this.classsss=standerd;
        console.log(`awais is in class ${this.classsss}`);
        
    }
}

let obj1 = new awais;

obj1.running();
obj1.cycling();
obj1.shouting();
obj1.study(10);