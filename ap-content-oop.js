/* OOP 補充單元：類別之間的關係（格式同 ap-content.js） */
(function(){
const CE=window.AP_CE;
const U5={id:'ap-unit-oop',extra:true,t:'OOP Extension',zh:'OOP 補充',tag:{zh:'補充 · OOP 進階',en:'Extra · More OOP'},
intro:{zh:'前面的單元學的是怎麼寫好一個類別；這個補充單元講的是類別和類別之間的關係：繼承、多型、抽象類別、介面，以及怎麼用 UML 把它們畫出來。這些是物件導向真正的核心。',en:'The earlier units are about writing a single class well. This extra unit is about how classes relate to each other: inheritance, polymorphism, abstract classes and interfaces, and how to draw them in UML. This is the real heart of object-oriented programming.'},
lessons:[
{n:'S1',h:{zh:'繼承',en:'Inheritance'},
p:{zh:'<b>繼承</b>讓一個類別（<b>子類別</b>，subclass）自動擁有另一個類別（<b>父類別</b>，superclass）的方法，用 <code>extends</code> 表示。關係要符合「<b>is-a</b>」：Dog <i>is an</i> Animal。子類別可以加自己的方法和變數。注意兩點：父類別的 <code>private</code> 變數子類別<b>不能直接用</b>，要透過 public 方法；constructor <b>不會被繼承</b>。Java 一個類別只能 extends 一個父類別。',
en:'<b>Inheritance</b> lets one class (the <b>subclass</b>) automatically get the methods of another (the <b>superclass</b>), written with <code>extends</code>. The relationship must be “<b>is-a</b>”: a Dog <i>is an</i> Animal. The subclass can add its own methods and variables. Two things to note: the subclass <b>cannot directly use</b> the superclass’s <code>private</code> variables and must go through public methods; and constructors are <b>not inherited</b>. A Java class can extend only one superclass.'},
code:{zh:`class Animal {
    private String name;
    public String getName() { return name; }
    public void eat() { ... }
}

class Dog extends Animal {        // Dog is-a Animal
    public void bark() {
        System.out.println(getName() + ": Woof!");
        // System.out.println(name);   // 編譯錯誤：name 是 Animal 的 private
    }
}`,en:`class Animal {
    private String name;
    public String getName() { return name; }
    public void eat() { ... }
}

class Dog extends Animal {        // Dog is-a Animal
    public void bark() {
        System.out.println(getName() + ": Woof!");
        // System.out.println(name);   // compile error: name is private to Animal
    }
}`},
full:`public class InheritanceDemo {
    public static void main(String[] args) {
        Dog d = new Dog("Lucky");
        d.eat();                         // inherited from Animal
        d.bark();                        // Dog's own method
        System.out.println(d.getName()); // inherited accessor
    }
}

class Animal {
    private String name;

    public Animal(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public void eat() {
        System.out.println(name + " is eating");
    }
}

class Dog extends Animal {
    public Dog(String name) {
        super(name);                     // constructors are not inherited
    }

    public void bark() {
        System.out.println(getName() + ": Woof!");
    }
}
// Output:
// Lucky is eating
// Lucky: Woof!
// Lucky`},
{n:'S2',h:{zh:'super 與建構子鏈',en:'super and Constructor Chaining'},
p:{zh:'子類別的 constructor 要先把父類別的部分建好：用 <code>super(...)</code> 呼叫父類別的 constructor，而且必須是<b>第一行</b>。沒寫的話，Java 會自動加上 <code>super()</code>（無參數）；如果父類別沒有無參數的 constructor，就會<b>編譯錯誤</b>。在方法裡，<code>super.方法()</code> 可以呼叫父類別版本的方法。',
en:'A subclass constructor must first build the superclass part: <code>super(...)</code> calls the superclass constructor and must be the <b>first statement</b>. If you leave it out, Java inserts <code>super()</code> with no arguments, and if the superclass has no no-argument constructor that is a <b>compile-time error</b>. Inside a method, <code>super.method()</code> calls the superclass’s version.'},
code:{zh:`class Student extends Person {
    private int grade;

    public Student(String name, int grade) {
        super(name);              // 一定要第一行
        this.grade = grade;
    }

    public String describe() {
        return super.describe() + ", Grade: " + grade;  // 先用父類別的版本
    }
}`,en:`class Student extends Person {
    private int grade;

    public Student(String name, int grade) {
        super(name);              // must be the first line
        this.grade = grade;
    }

    public String describe() {
        return super.describe() + ", Grade: " + grade;  // reuse the parent's version
    }
}`},
full:`public class SuperDemo {
    public static void main(String[] args) {
        Student s = new Student("Mei", 11);
        System.out.println(s.describe());
    }
}

class Person {
    private String name;

    public Person(String name) {
        this.name = name;
        System.out.println("Person constructor");
    }

    public String describe() {
        return "Name: " + name;
    }
}

class Student extends Person {
    private int grade;

    public Student(String name, int grade) {
        super(name);                       // runs Person's constructor first
        this.grade = grade;
        System.out.println("Student constructor");
    }

    public String describe() {
        return super.describe() + ", Grade: " + grade;
    }
}
// Output:
// Person constructor
// Student constructor
// Name: Mei, Grade: 11`},
{n:'S3',h:{zh:'方法覆寫',en:'Method Overriding'},
p:{zh:'子類別寫一個和父類別<b>簽章完全相同</b>的方法，就是<b>覆寫</b>（override），子類別的物件會用自己的版本。和<b>多載</b>（overload）不同：多載是同名但<b>參數不同</b>，是另一個方法。在方法上面加 <code>@Override</code>，如果你不小心打錯名稱或參數，編譯器會提醒你。',
en:'When a subclass writes a method with <b>exactly the same signature</b> as one in its superclass, it <b>overrides</b> it, and the subclass’s objects use their own version. This differs from <b>overloading</b>, which uses the same name with <b>different parameters</b> and creates a separate method. Put <code>@Override</code> above the method and the compiler will warn you if you mistype the name or parameters.'},
code:{zh:`class Shape {
    public double area() { return 0; }
}
class Circle extends Shape {
    private double r;
    @Override
    public double area() { return Math.PI * r * r; }   // 覆寫：簽章相同
    public double area(double scale) { ... }           // 多載：參數不同
    @Override
    public double Area() { ... }   // 編譯錯誤：父類別沒有 Area()，@Override 幫你抓到`,en:`class Shape {
    public double area() { return 0; }
}
class Circle extends Shape {
    private double r;
    @Override
    public double area() { return Math.PI * r * r; }   // override: same signature
    public double area(double scale) { ... }           // overload: different parameters
    @Override
    public double Area() { ... }   // compile error: no Area() in Shape, caught by @Override`},
full:`public class OverrideDemo {
    public static void main(String[] args) {
        Shape c = new Circle(1);
        Shape r = new Rect(2, 3);
        System.out.println(c);   // Shape with area 3.141592653589793
        System.out.println(r);   // Shape with area 6.0
    }
}

class Shape {
    public double area() {
        return 0;
    }

    @Override
    public String toString() {          // overrides Object's toString
        return "Shape with area " + area();
    }
}

class Circle extends Shape {
    private double r;
    public Circle(double r) { this.r = r; }

    @Override
    public double area() {
        return Math.PI * r * r;
    }
}

class Rect extends Shape {
    private double w, h;
    public Rect(double w, double h) { this.w = w; this.h = h; }

    @Override
    public double area() {
        return w * h;
    }
}`},
{n:'S4',h:{zh:'多型',en:'Polymorphism'},
p:{zh:'父類別型別的變數可以指向子類別物件：<code>Animal a = new Dog();</code>。口訣是「<b>編譯看左邊，執行看右邊</b>」：能不能呼叫某個方法，看宣告型別（左邊的 Animal 有沒有這個方法）；實際執行哪個版本，看物件的真實型別（右邊的 Dog）。這讓同一段程式可以處理很多種物件，例如 <code>ArrayList&lt;Animal&gt;</code> 裡放狗和貓，一個迴圈全部呼叫 <code>speak()</code>。',
en:'A superclass variable can refer to a subclass object: <code>Animal a = new Dog();</code>. Remember: <b>the compiler checks the declared type, the run time uses the actual type</b>. Whether you may call a method depends on the declared type (does Animal, on the left, have it?); which version runs depends on the object’s real type (Dog, on the right). This lets one piece of code handle many kinds of object: put dogs and cats in an <code>ArrayList&lt;Animal&gt;</code> and call <code>speak()</code> on all of them in one loop.'},
code:{zh:`Animal a = new Dog("Lucky");   // 宣告型別 Animal，實際型別 Dog
a.speak();         // Woof!：執行時用 Dog 的版本
a.bark();          // 編譯錯誤：Animal 沒有 bark()
((Dog) a).bark();  // 轉型之後可以

Animal b = new Cat("Mimi");
((Dog) b).bark();  // 執行時錯誤：ClassCastException`,en:`Animal a = new Dog("Lucky");   // declared type Animal, actual type Dog
a.speak();         // Woof!: Dog's version runs
a.bark();          // compile error: Animal has no bark()
((Dog) a).bark();  // fine after a cast

Animal b = new Cat("Mimi");
((Dog) b).bark();  // run-time error: ClassCastException`},
full:`import java.util.ArrayList;

public class PolymorphismDemo {
    public static void main(String[] args) {
        ArrayList<Animal> pets = new ArrayList<Animal>();
        pets.add(new Dog("Lucky"));
        pets.add(new Cat("Mimi"));
        pets.add(new Animal("Generic"));

        for (Animal a : pets) {
            a.speak();          // each object uses its own version
        }

        Animal x = pets.get(0);
        // x.fetch();           // compile error: Animal has no fetch()
        if (x instanceof Dog) {
            ((Dog) x).fetch();  // safe cast
        }
    }
}

class Animal {
    protected String name;      // protected: visible to subclasses
    public Animal(String name) { this.name = name; }
    public void speak() { System.out.println(name + ": ..."); }
}

class Dog extends Animal {
    public Dog(String name) { super(name); }
    @Override
    public void speak() { System.out.println(name + ": Woof!"); }
    public void fetch() { System.out.println(name + " fetches the ball"); }
}

class Cat extends Animal {
    public Cat(String name) { super(name); }
    @Override
    public void speak() { System.out.println(name + ": Meow!"); }
}
// Output:
// Lucky: Woof!
// Mimi: Meow!
// Generic: ...
// Lucky fetches the ball`},
{n:'S5',h:{zh:'抽象類別',en:'Abstract Classes'},
p:{zh:'有些父類別只是概念，本身不該被建立，例如「形狀」：你只能畫圓形或正方形，沒有單純的「形狀」。這時把它宣告成 <code>abstract</code>。<b>抽象方法</b>只有標頭、沒有內容，<b>每個非抽象的子類別都必須實作它</b>。抽象類別<b>不能 new</b>，但可以有 constructor、instance variables 和一般方法，也可以當變數型別使用。',
en:'Some superclasses are only ideas and should never be created themselves, like “shape”: you draw circles or squares, never a plain shape. Declare such a class <code>abstract</code>. An <b>abstract method</b> has a header but no body, and <b>every non-abstract subclass must implement it</b>. An abstract class <b>cannot be instantiated</b> with new, but it can have constructors, instance variables and ordinary methods, and it can be used as a variable type.'},
code:{zh:`abstract class Shape {
    public abstract double area();        // 沒有內容，子類別一定要寫
    public String describe() {            // 一般方法
        return "Area: " + area();
    }
}

class Square extends Shape {
    private double side;
    public double area() { return side * side; }
}

Shape s = new Shape();     // 編譯錯誤：抽象類別不能 new
Shape t = new Square(2);   // 可以`,en:`abstract class Shape {
    public abstract double area();        // no body: subclasses must write it
    public String describe() {            // an ordinary method
        return "Area: " + area();
    }
}

class Square extends Shape {
    private double side;
    public double area() { return side * side; }
}

Shape s = new Shape();     // compile error: cannot instantiate
Shape t = new Square(2);   // fine`},
full:`public class AbstractDemo {
    public static void main(String[] args) {
        Shape[] shapes = { new Square(2), new Circle(1) };
        for (Shape s : shapes) {
            System.out.println(s.describe());
        }
        // Shape x = new Shape("?");   // compile error
    }
}

abstract class Shape {
    private String name;

    public Shape(String name) {        // abstract classes can have constructors
        this.name = name;
    }

    public abstract double area();

    public String describe() {
        return name + ": " + area();
    }
}

class Square extends Shape {
    private double side;
    public Square(double side) {
        super("Square");
        this.side = side;
    }
    public double area() { return side * side; }
}

class Circle extends Shape {
    private double r;
    public Circle(double r) {
        super("Circle");
        this.r = r;
    }
    public double area() { return Math.PI * r * r; }
}
// Output:
// Square: 4.0
// Circle: 3.141592653589793`},
{n:'S6',h:{zh:'介面',en:'Interfaces'},
p:{zh:'<b>介面</b>（interface）是一份「能力清單」：只規定要有哪些方法，不管怎麼做。類別用 <code>implements</code> 實作介面，就必須寫出所有方法。和抽象類別的差別：一個類別只能 <code>extends</code> 一個類別，但可以 <code>implements</code> <b>好幾個</b>介面；介面沒有 instance variables。Java 內建的 <code>Comparable</code> 就是介面，實作 <code>compareTo</code> 之後，物件就能被排序。',
en:'An <b>interface</b> is a list of abilities: it says which methods must exist, not how they work. A class <code>implements</code> an interface and must then write all its methods. Compared with abstract classes: a class can <code>extend</code> only one class but can <code>implement</code> <b>several</b> interfaces, and interfaces have no instance variables. Java’s built-in <code>Comparable</code> is an interface; implement <code>compareTo</code> and your objects can be sorted.'},
code:{zh:`interface Payable {
    double pay();                 // 自動是 public abstract
}

class Invoice implements Payable {
    private double amount;
    public double pay() { return amount; }
}

class Employee implements Payable, Comparable<Employee> {   // 可以實作多個
    public double pay() { ... }
    public int compareTo(Employee other) { ... }
}`,en:`interface Payable {
    double pay();                 // automatically public abstract
}

class Invoice implements Payable {
    private double amount;
    public double pay() { return amount; }
}

class Employee implements Payable, Comparable<Employee> {   // several at once
    public double pay() { ... }
    public int compareTo(Employee other) { ... }
}`},
full:`import java.util.ArrayList;
import java.util.Collections;

public class InterfaceDemo {
    public static void main(String[] args) {
        ArrayList<Payable> bills = new ArrayList<Payable>();
        bills.add(new Employee("Ann", 60000));
        bills.add(new Invoice(1200));
        double total = 0;
        for (Payable p : bills) {
            total += p.pay();
        }
        System.out.println("Total this month: " + total);  // 6200.0

        ArrayList<Employee> staff = new ArrayList<Employee>();
        staff.add(new Employee("Bo", 72000));
        staff.add(new Employee("Ann", 60000));
        staff.add(new Employee("Cy", 48000));
        Collections.sort(staff);                 // uses compareTo
        System.out.println(staff);               // [Cy, Ann, Bo]
    }
}

interface Payable {
    double pay();
}

class Invoice implements Payable {
    private double amount;
    public Invoice(double amount) { this.amount = amount; }
    public double pay() { return amount; }
}

class Employee implements Payable, Comparable<Employee> {
    private String name;
    private double salary;          // per year

    public Employee(String name, double salary) {
        this.name = name;
        this.salary = salary;
    }

    public double pay() {           // monthly pay
        return salary / 12;
    }

    public int compareTo(Employee other) {   // lower salary first
        return Double.compare(salary, other.salary);
    }

    public String toString() { return name; }
}`},
{n:'S7',h:{zh:'Object 類別與 equals',en:'The Object Class and equals'},
p:{zh:'Java 所有類別最上層都是 <code>Object</code>，所以每個物件都有 <code>toString()</code> 和 <code>equals()</code>。但 <code>Object</code> 的 <code>equals</code> 其實就是 <code>==</code>：只比是不是同一個物件。想比較內容，就要<b>覆寫</b> <code>equals(Object other)</code>。常見錯誤是把參數寫成 <code>equals(Point other)</code>，這是<b>多載</b>不是覆寫，很多情況下不會被呼叫到。（實務上覆寫 equals 時也要覆寫 hashCode，這裡先不深入。）',
en:'Every Java class ultimately extends <code>Object</code>, so every object has <code>toString()</code> and <code>equals()</code>. But <code>Object</code>’s <code>equals</code> is just <code>==</code>: it only checks for the same object. To compare contents, <b>override</b> <code>equals(Object other)</code>. A classic mistake is writing <code>equals(Point other)</code>, which <b>overloads</b> rather than overrides and is often never called. (In practice you should override hashCode too; we leave that aside here.)'},
code:{zh:`@Override
public boolean equals(Object other) {      // 參數一定要是 Object
    if (!(other instanceof Point)) return false;
    Point p = (Point) other;
    return x == p.x && y == p.y;
}

Point a = new Point(1, 2), b = new Point(1, 2);
a == b        // false：不同物件
a.equals(b)   // true：內容相同（因為覆寫了）`,en:`@Override
public boolean equals(Object other) {      // the parameter must be Object
    if (!(other instanceof Point)) return false;
    Point p = (Point) other;
    return x == p.x && y == p.y;
}

Point a = new Point(1, 2), b = new Point(1, 2);
a == b        // false: different objects
a.equals(b)   // true: same contents (because we overrode it)`},
full:`import java.util.ArrayList;

public class EqualsDemo {
    public static void main(String[] args) {
        Point a = new Point(1, 2);
        Point b = new Point(1, 2);
        Point c = a;

        System.out.println(a == b);        // false
        System.out.println(a.equals(b));   // true
        System.out.println(a == c);        // true
        System.out.println(a);             // (1, 2)

        ArrayList<Point> list = new ArrayList<Point>();
        list.add(new Point(3, 4));
        System.out.println(list.contains(new Point(3, 4)));  // true: uses equals
    }
}

class Point {
    private int x, y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public boolean equals(Object other) {
        if (!(other instanceof Point)) return false;
        Point p = (Point) other;
        return x == p.x && y == p.y;
    }

    @Override
    public int hashCode() {
        return 31 * x + y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}`},
{n:'S8',h:{zh:'組合與聚合',en:'Composition and Aggregation'},
p:{zh:'不是所有關係都該用繼承。「<b>is-a</b>」用繼承（Dog is an Animal）；「<b>has-a</b>」用 instance variable 放另一個物件（Car has an Engine）。has-a 又分兩種：<b>組合</b>（composition）是整體自己建立並擁有零件，整體消失零件也跟著消失，例如車子和引擎；<b>聚合</b>（aggregation）是整體只是參考外面已經存在的物件，例如球隊和球員，球隊解散了球員還在。',
en:'Not every relationship should be inheritance. “<b>Is-a</b>” calls for inheritance (a Dog is an Animal); “<b>has-a</b>” means storing another object in an instance variable (a Car has an Engine). There are two kinds of has-a: in <b>composition</b> the whole creates and owns its parts, which disappear with it, like a car and its engine; in <b>aggregation</b> the whole only refers to objects that exist independently, like a team and its players, who remain when the team breaks up.'},
code:{zh:`class Car {
    private Engine engine;
    public Car() {
        engine = new Engine(150);     // 組合：自己建立零件
    }
}

class Team {
    private ArrayList<Player> players = new ArrayList<Player>();
    public void add(Player p) {       // 聚合：放進外面建好的物件
        players.add(p);
    }
}`,en:`class Car {
    private Engine engine;
    public Car() {
        engine = new Engine(150);     // composition: creates its own part
    }
}

class Team {
    private ArrayList<Player> players = new ArrayList<Player>();
    public void add(Player p) {       // aggregation: stores an existing object
        players.add(p);
    }
}`},
full:`import java.util.ArrayList;

public class HasADemo {
    public static void main(String[] args) {
        Car car = new Car("Taxi", 150);
        car.drive();

        Player ann = new Player("Ann");
        Player bo = new Player("Bo");
        Team team = new Team("Tigers");
        team.add(ann);
        team.add(bo);
        System.out.println(team);       // Tigers: [Ann, Bo]
        team = null;                    // the team is gone...
        System.out.println(ann);        // ...but Ann still exists
    }
}

// Composition: Car creates and owns its Engine
class Engine {
    private int horsepower;
    public Engine(int hp) { horsepower = hp; }
    public int getHorsepower() { return horsepower; }
}

class Car {
    private String name;
    private Engine engine;
    public Car(String name, int hp) {
        this.name = name;
        engine = new Engine(hp);
    }
    public void drive() {
        System.out.println(name + " drives with " + engine.getHorsepower() + " hp");
    }
}

// Aggregation: Team refers to Players created elsewhere
class Player {
    private String name;
    public Player(String name) { this.name = name; }
    public String toString() { return name; }
}

class Team {
    private String name;
    private ArrayList<Player> players = new ArrayList<Player>();
    public Team(String name) { this.name = name; }
    public void add(Player p) { players.add(p); }
    public String toString() { return name + ": " + players; }
}`},
{n:'S9',h:{zh:'UML 類別圖',en:'UML Class Diagrams'},
p:{zh:'<b>UML 類別圖</b>是用圖表示類別的標準畫法。常見的練習是看圖寫出程式，或從程式畫出圖。每個類別是一個三格的框：類別名稱、屬性、方法。<code>-</code> 是 private、<code>+</code> 是 public、<code>#</code> 是 protected，型別寫在冒號後面。類別之間的線：空心三角形實線是繼承、空心三角形虛線是實作介面、實心菱形是組合、空心菱形是聚合。按「看完整程式」可以看到這張圖對應的 Java 程式碼。',
en:'A <b>UML class diagram</b> is the standard way to draw classes. Typical exercises are writing code from a diagram or drawing one from code. Each class is a box with three parts: name, attributes, methods. <code>-</code> means private, <code>+</code> public and <code>#</code> protected, with types after a colon. Lines between classes: a solid line with a hollow triangle is inheritance, a dashed line with a hollow triangle is implementing an interface, a filled diamond is composition and a hollow diamond is aggregation. Open the full program to see the Java code for this diagram.'},
code:{zh:`+--------------------------------+
|          BankAccount           |
+--------------------------------+
| - owner : String               |
| - balance : int                |
+--------------------------------+
| + BankAccount(owner : String)  |
| + deposit(amt : int) : void    |
| + getBalance() : int           |
+--------------------------------+

Dog ───────▷ Animal      繼承（extends）
Invoice ┄┄┄▷ Payable     實作介面（implements）
Car ◆────── Engine       組合
Team ◇───── Player       聚合`,en:`+--------------------------------+
|          BankAccount           |
+--------------------------------+
| - owner : String               |
| - balance : int                |
+--------------------------------+
| + BankAccount(owner : String)  |
| + deposit(amt : int) : void    |
| + getBalance() : int           |
+--------------------------------+

Dog ───────▷ Animal      inheritance (extends)
Invoice ┄┄┄▷ Payable     implements an interface
Car ◆────── Engine       composition
Team ◇───── Player       aggregation`},
full:`// Java code for the BankAccount box in the diagram
public class BankAccount {
    private String owner;      // - owner : String
    private int balance;       // - balance : int

    public BankAccount(String owner) {      // + BankAccount(owner : String)
        this.owner = owner;
        balance = 0;
    }

    public void deposit(int amt) {          // + deposit(amt : int) : void
        balance += amt;
    }

    public int getBalance() {               // + getBalance() : int
        return balance;
    }

    public static void main(String[] args) {
        BankAccount acc = new BankAccount("Lin");
        acc.deposit(250);
        System.out.println(acc.getBalance());   // 250
    }
}`}],
trap:{zh:['繼承要符合 is-a。「車子 extends 引擎」是錯的，車子 has-a 引擎，要用組合。','子類別不能直接用父類別的 <code>private</code> 變數，要用 getter，或父類別改成 <code>protected</code>。','<code>super(...)</code> 一定要是 constructor 的第一行。','多型口訣：<b>編譯看左邊，執行看右邊</b>。','覆寫 equals 時參數要寫 <code>Object</code>，寫成自己的類別就變成多載了。'],
en:['Inheritance must be is-a. “Car extends Engine” is wrong; a car has-an engine, so use composition.','A subclass cannot use the superclass’s <code>private</code> variables directly; use a getter, or make them <code>protected</code>.','<code>super(...)</code> must be the first line of a constructor.','For polymorphism: <b>the compiler checks the declared type, the run time uses the actual type</b>.','When overriding equals the parameter must be <code>Object</code>; using your own class overloads it instead.']},
qs:[
{q:{zh:'Animal 有 private String name 和 public String getName()。Dog extends Animal。在 Dog 的方法裡，哪一行可以編譯？',en:'Animal has private String name and public String getName(). Dog extends Animal. Inside a Dog method, which line compiles?'},o:['System.out.println(name);','System.out.println(getName());','System.out.println(Animal.name);','System.out.println(super.name);'],a:1,why:{zh:'private 只有 Animal 自己能用，子類別也不行，所以 A、C、D 都會編譯錯誤。getName() 是 public，會被繼承，可以直接呼叫。',en:'private members are usable only inside Animal itself, not even in subclasses, so A, C and D fail to compile. getName() is public and inherited, so it can be called directly.'}},
{q:{zh:'執行 new Student("Mei", 11) 會依序印出什麼？（用 S2 的 Person 與 Student）',en:'What does new Student("Mei", 11) print, in order? (Use Person and Student from S2.)'},o:[{zh:'Student constructor，然後 Person constructor',en:'Student constructor, then Person constructor'},{zh:'Person constructor，然後 Student constructor',en:'Person constructor, then Student constructor'},{zh:'只有 Student constructor',en:'Only Student constructor'},CE],a:1,why:{zh:'super(name) 是 Student constructor 的第一行，所以會先跑完 Person 的 constructor（印出 Person constructor），才回來執行 Student 剩下的部分。',en:'super(name) is the first line of Student’s constructor, so Person’s constructor runs to completion first (printing Person constructor) before the rest of Student’s constructor.'}},
{q:{zh:'Animal 和 Dog 都有 speak()，Dog 的版本印出 Woof。執行結果是？',en:'Animal and Dog both have speak(); Dog’s prints Woof. What happens?'},code:`Animal a = new Dog("Lucky");
a.speak();`,o:[{zh:'印出 Animal 版本的內容',en:'Animal’s version runs'},{zh:'印出 Woof',en:'Prints Woof'},CE,'ClassCastException'],a:1,why:{zh:'執行看右邊：物件實際上是 Dog，所以呼叫 Dog 覆寫的 speak()。這就是多型。',en:'At run time the actual type is used: the object is a Dog, so Dog’s overriding speak() runs. That is polymorphism.'}},
{q:{zh:'bark() 只寫在 Dog 裡，Animal 沒有。執行結果是？',en:'bark() exists only in Dog, not in Animal. What happens?'},code:`Animal a = new Dog("Lucky");
a.bark();`,o:[{zh:'印出 bark 的內容',en:'bark runs'},CE,'ClassCastException','NullPointerException'],a:1,why:{zh:'編譯看左邊：a 的宣告型別是 Animal，Animal 沒有 bark()，編譯器不讓你呼叫。要寫 ((Dog) a).bark()。',en:'The compiler checks the declared type: a is declared as Animal, which has no bark(), so it will not compile. You need ((Dog) a).bark().'}},
{q:{zh:'Shape 是 abstract 類別，Square extends Shape 且實作了所有抽象方法。哪一行會編譯錯誤？',en:'Shape is abstract and Square extends Shape, implementing every abstract method. Which line fails to compile?'},o:['Shape s = new Square(2);','Square q = new Square(2);','Shape s = new Shape();','Shape[] arr = new Shape[3];'],a:2,why:{zh:'抽象類別不能 new。但抽象類別可以當變數型別（A）、也可以建立它的陣列（D），陣列裡一開始都是 null，並沒有建立 Shape 物件。',en:'An abstract class cannot be instantiated. It can still be a variable type (A), and you can create an array of it (D): the array starts full of null, so no Shape object is created.'}},
{q:{zh:'下列關於 Java 類別的敘述，哪一個正確？',en:'Which statement about Java classes is true?'},o:[{zh:'一個類別可以 extends 兩個類別',en:'A class can extend two classes'},{zh:'一個類別可以 extends 一個類別，同時 implements 多個介面',en:'A class can extend one class and implement several interfaces'},{zh:'介面可以有 instance variables',en:'An interface can have instance variables'},{zh:'抽象類別不能有 constructor',en:'An abstract class cannot have a constructor'}],a:1,why:{zh:'Java 只能單一繼承，但可以實作多個介面。介面沒有 instance variables（只能有常數）。抽象類別可以有 constructor，給子類別用 super(...) 呼叫。',en:'Java allows single inheritance but multiple interfaces. Interfaces have no instance variables (constants only). Abstract classes can have constructors, which subclasses call with super(...).'}},
{q:{zh:'Point 寫了 public boolean equals(Point other)（參數是 Point 不是 Object），比較 x 和 y。執行結果是？',en:'Point defines public boolean equals(Point other) (parameter Point, not Object), comparing x and y. What is printed?'},code:`Object o = new Point(1, 2);
Point p = new Point(1, 2);
System.out.println(p.equals(o));`,o:['true','false',CE,'ClassCastException'],a:1,why:{zh:'equals(Point) 是多載，不是覆寫。o 的宣告型別是 Object，所以編譯器選的是從 Object 繼承來的 equals(Object)，它只比是不是同一個物件，結果是 false。這就是為什麼參數要寫 Object。',en:'equals(Point) overloads rather than overrides. o is declared as Object, so the compiler picks the inherited equals(Object), which only checks for the same object: false. That is why the parameter must be Object.'}},
{q:{zh:'哪一組關係最適合用「組合」（composition）？',en:'Which relationship is the best fit for composition?'},o:[{zh:'Dog 和 Animal',en:'Dog and Animal'},{zh:'House 和它的 Room（房子拆了房間也不存在）',en:'A House and its Rooms (demolish the house and the rooms are gone)'},{zh:'Course 和修課的 Student',en:'A Course and its enrolled Students'},{zh:'Circle 和 Shape',en:'Circle and Shape'}],a:1,why:{zh:'A、D 是 is-a，應該用繼承。C 的學生在課程結束後還存在，是聚合。B 的房間屬於房子、跟著房子一起消失，是組合。',en:'A and D are is-a relationships, so use inheritance. In C the students outlive the course, which is aggregation. In B the rooms belong to the house and disappear with it: composition.'}},
{q:{zh:'哪一組是「覆寫」（override）？',en:'Which pair is an override?'},o:[{zh:'同一個類別裡的 area() 和 area(double s)',en:'area() and area(double s) in the same class'},{zh:'父類別的 area() 和子類別的 area()，簽章相同',en:'area() in the superclass and area() with the same signature in the subclass'},{zh:'父類別的 area() 和子類別的 area(int n)',en:'area() in the superclass and area(int n) in the subclass'},{zh:'兩個不相關類別各自的 area()',en:'area() in two unrelated classes'}],a:1,why:{zh:'覆寫要有繼承關係，而且簽章完全相同。A 和 C 參數不同，是多載；D 沒有繼承關係，只是剛好同名。',en:'Overriding needs an inheritance relationship and an identical signature. A and C have different parameters, so they are overloads; D has no inheritance, just a shared name.'}}]};

window.AP_UNITS.push(U5);
})();
