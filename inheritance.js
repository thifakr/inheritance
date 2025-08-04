// class Animal {
//     constructor(name) {
//         this.name = name;
//     }

//     eat() {
//         console.log(`${this.name} sedang makan.`);
//     }
// }

// class Cat extends Animal {
//     constructor(name, color) {
//         super(name);
//         this.color = color;
//     }
//     meow() {
//         console.log(`${this.name} si ${this.color} mengeong.`);
//     }
// }

// const kucing = new Cat("Cimong","Calico");
// kucing.eat();
// kucing.meow();

// Latihan 1
class Animal {
    constructor(name) {
        this.name = name;
    }

    speak() {
        console.log(`${this.name} bersuara.`);
    }
}

class Dog extends Animal {
    bark() {
        console.log(`${this.name} menggonggong.`);
    }
}

class Bird extends Animal {
    fly() {
        console.log(`${this.name} sedang terbang.`);
    }
}

const anjing = new Dog("Roscoe");
anjing.speak();  
anjing.bark();   

const burung = new Bird("Eagle");
burung.speak(); 
burung.fly();    

 
// Latihan 2
class Employee {
    constructor(name, position, salary) {
        this.name = name;
        this.position = position;
        this.salary = salary;
    }

    info() {
        console.log(`${this.name} bekerja sebagai ${this.position} dengan gaji ${this.salary}.`);
    }
}

class Manager extends Employee {
    constructor(name, position, salary, department) {
        super(name, position, salary);
        this.department = department;
    }

    lead() {
        console.log(`${this.name} memimpin departemen ${this.department}.`);
    }
}

const pegawai = new Employee("Jabik", "Staff IT", 5000000);
pegawai.info();

const manajer = new Manager("Athifa", "Manager IT", 10000000, "IT");
manajer.info();
manajer.lead();
