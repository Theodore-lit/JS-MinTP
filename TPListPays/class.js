// class User {
//   constructor(name) {
//     this.name = name;
//   }
//   static role = "Stagiaire";

//   sayRole() {
//     console.log("Rôle par défaut :",User.role);
//   }
//   greet() {
//     console.log(`Bonjour ${this.name}`);
//   }
// }
// let user = new User("Breton");
// user.greet();
// user.sayRole();

// class Animal {
//   static respire = true;
//   constructor(name) {
//     this.name = name;
//     console.log("je suis un animal créer par Tomy");
//   }
//   yell(which) {
//     console.log("My crie is:", which, "and", "I'm a:", this.name);
//   }
// }
// let duck = new Animal("Duck");
// duck.yell("coin-coin");
// // console.log(new Date());

/**
 * 📌 Énoncé
Créer une classe Counter :
propriété privée #count (initialisée à 0)
méthode increment()
méthode show()
 */
class Counter {
  #count = 0;
  increment(amount) {
    this.#count += amount;
  }
  show() {
    console.log("Votre Compte:", this.#count + "$");
  }
}
let bank = new Counter();
bank.increment(1000);
bank.show();
bank.increment(5000);
bank.show();
bank.increment(1000000);
bank.show();

class Student {
  constructor(name, grade) {
    this.name = name;
    this.grade = grade;
  }

  isPassed() {
    this.grade >= 10
      ? console.log(`${this.name}: Admis`)
      : console.log(`${this.name}: Ajourné`);
  }
}
let student1 = new Student("Theodore", 19);
student1.isPassed();

class SecureUser {
  #password;
  constructor(thePassword) {
    this.#password = thePassword;
  }

  checkPassword(pwd) {
    this.#password == pwd
      ? console.log("Mot de passe correct")
      : console.log("Mot de passe incorrect");
  }
}
let security = new SecureUser("1234");
security.checkPassword("1234");

class BankAccount {
  #owner;
  #balance = 0;
  #isActive;
  #transactions;
  constructor(owner, solde) {
    this.#owner = owner;
    solde <= 0 ? console.log("Solde invalide") : (this.#balance = solde);
    this.#isActive = true;
    this.#transactions = [];
  }

  deposit(amount) {
    if (this.#isActive !== true || amount <= 0) {
      return console.log("Impossible d'éffectuer cette opération");
    } else {
      this.#balance += amount;
      this.#transactions.push({
        transaction_Type: "Deposit",
        Deposit_Value: amount,
        Date: Date(),
      });
    }
  }

  withdraw(amount) {
    if (this.#isActive !== true || amount <= 0) {
      return console.log("Impossible d'éffectuer cette opération");
    } else {
      this.#balance -= amount;
      this.#transactions.push({
        transaction_Type: "Withdraw",
        Withdraw_Value: amount,
        Date: Date(),
      });
    }
  }

  disableAccount() {
    this.#isActive = false;
  }

  enableAccount() {
    this.#isActive = true;
  }

  getBalance() {
    return "Le solde de votre compte bancaire est: " + this.#balance;
  }

  getTransaction() {
    return this.#transactions;
  }

  getStatus() {
    return "Votre compte bancaire est: " + this.#isActive;
  }
}
let ecobank = new BankAccount("Theodore", 458);
ecobank.deposit(200);
ecobank.disableAccount();
ecobank.withdraw(300);
ecobank.enableAccount();
ecobank.withdraw(300);
console.log(ecobank.getBalance());
console.log(ecobank.getTransaction());

// class Car {
//   constructor(brand) {
//     this._carname = brand;
//   }
//   set carname(x) {
//     this._carname = x;
//   }
//   get carname() {
//     return this._carname;
//   }
// }

// const myCar = new Car("Ford");
// myCar.carname = "Volvo";
// console.log(myCar);

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  get info() {
    return `Il s'appelle ${this.name}, agée de ${this.age}ans,`;
  }
}
class Employee extends Person {
  constructor(name, age, salary) {
    super(name, age);
    this.salary = salary;
  }
  get detail() {
    return this.info + "il Gagne un salaire de " + this.salary + "$";
  }
}
let entreprise = new Employee("Theodore", 20, 300000);
console.log(entreprise.detail);

class Account {
  #balance;
  constructor(solde) {
    this.#balance = solde;
  }
  get balance() {
    return this.#balance;
  }
  set balance(b) {
    if (!(b <= 0)) {
      this.#balance = b;
    } else {
      console.log("Impossible");
      return;
    }
  }
}

class savingsAccout extends Account {
  // constructor(balance) {
  //   super(balance);
  // }
  addInterest(rate) {
    return (this.balance += this.balance * rate);
  }
}

let account = new Account();
let savings = new savingsAccout(300);
console.log(account.balance);
account.balance = 100;
console.log(savings.addInterest(2));

/**
 * Exo
 */

class Vehicule {
  constructor(brand, model, year) {
    this._brand = brand;
    this._model = model;
    this._year = year;
    this._isRunning = false;
    this._kilometre = 0;
  }

  start() {
    this._isRunning = true;
  }

  stop() {
    this._isRunning = false;
  }

  drive(distance) {
    if (this._isRunning == false) {
      console.log("Demarer d'abord votre véhicule");
      return;
    } else {
      return (this._kilometre += distance);
    }
  }
}

class Car extends Vehicule {
  constructor(brand, model, year) {
    super(brand, model, year);
    this._doors = false;
    this._fuelType = "essence";
  }
  openTrunk() {
    this._doors = true;
  }
  closeTrunk() {
    this._doors = false;
  }
}

class ElectricCar extends Car {
  constructor(brand, model, year, batteryLevel) {
    super(brand, model, year);
    this._batteryLevel = batteryLevel;
  }
  charge(amount) {
    if (amount <= 100 && amount > 0) {
      amount > this._batteryLevel
        ? (this._batteryLevel = 0)
        : (this._batteryLevel = this._batteryLevel - amount);
    }
  }

  checkBattery() {
    return this._batteryLevel;
  }
}

class Truck extends Vehicule {
  constructor(brand, model, year, maxLoad) {
    super(brand, model, year);
    this._maxLoad = maxLoad;
    this._currentLoad = 0;
  }

  load(weight) {
    if (maxLoad < weight) {
      return "Votre marchandise dépasse la capacité de votre malle arrière";
    } else {
      this._currentLoad += weight;
    }
  }
  unload(weight) {
    this._currentLoad = this._currentLoad - weight;
  }
}

const tesla = new ElectricCar("Tesla", "Model 3", 2024, 6);
tesla.start();
tesla.drive(120);

const truck = new Truck("Volvo", "FH16", 2022, 200000);
truck.start();
