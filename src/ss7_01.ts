class Employee {
    name:string
    protected company:string
    private phone2:string
    constructor(name:string,company:string,phone2:string){
        this.name=name
        this.company=company
        this.phone2=phone2
    }
    get phone(){
        return this.phone2
    }
    printInfo():void{
        console.log(`${this.name} ${this.company} ${this.phone}`);
        
    }
}
class Manager extends Employee{
    teamSize:number
    constructor(teamSize:number,name:string,company:string,phone:string){
        super(name,company,phone)
        this.teamSize=teamSize
    }
    printInfo(): void{
         console.log( `${this.teamSize} ${this.name} ${this.company} ${this.phone}`);

    }
}
let manage=new Manager(3,`nam`,`riki`,`09848843`)
manage.printInfo()