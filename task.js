//1. Create an object with name, age, and method sayHello().

let obj = {
  name: "Meena",
  age: 20,
  sayHello: function () {
    return "Hi " + this.name;
  },
};
console.log(obj.sayHello());

//2. Access and modify object properties.

let ob = { id: 82, nam: "saranya" };
console.log(ob.nam);
ob.id = 86;
console.log(ob.id);
ob.age = 20;
console.log(ob);

//3. Call an object method.

let detail = {
  id: 1,
  nam: "Malar",
  age: function () {
    {
      if (this.nam === "Malar") {
        return 20;
      }
    }
  },
};
console.log("Name:" + detail.nam + " " + "Age" + detail.age());
