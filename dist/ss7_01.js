class Employee {
    name;
    company;
    phone2;
    constructor(name, company, phone2) {
        this.name = name;
        this.company = company;
        this.phone2 = phone2;
    }
    get phone() {
        return this.phone2;
    }
    printInfo() {
        console.log(`${this.name} ${this.company} ${this.phone}`);
    }
}
class Manager extends Employee {
    teamSize;
    constructor(teamSize, name, company, phone) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo() {
        console.log(`${this.teamSize} ${this.name} ${this.company} ${this.phone}`);
    }
}
let manage = new Manager(3, `nam`, `riki`, `09848843`);
manage.printInfo();
export {};
//# sourceMappingURL=ss7_01.js.map