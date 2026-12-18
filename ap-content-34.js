/* AP CSA 課程內容 Unit 3、4（格式同 ap-content.js） */
(function(){
const CE=window.AP_CE;

/* =================== UNIT 3 =================== */
const U3={id:'ap-unit-3',t:'Class Creation',zh:'設計類別',w:'10–18%',
lessons:[
{n:'3.1',h:{zh:'抽象化與程式設計',en:'Abstraction and Program Design'},
p:{zh:'<b>抽象化</b>是只留下重要的細節、藏起不重要的。<b>資料抽象</b>：用一個類別把相關資料包在一起（例如 Student 有姓名、分數）；<b>程序抽象</b>：把步驟包成一個方法，使用的人只要知道它做什麼，不用知道怎麼做。設計類別時先列出：它要記住什麼（屬性）、能做什麼（行為）。這也是 FRQ Class Design 的第一步。',
en:'<b>Abstraction</b> means keeping the details that matter and hiding the rest. <b>Data abstraction</b> bundles related data into a class (a Student has a name and a score); <b>procedural abstraction</b> wraps steps in a method, so callers need to know what it does, not how. When designing a class, list what it must remember (attributes) and what it can do (behaviors) first. That is also step one of the Class Design FRQ.'},
code:{zh:`// 設計 BankAccount：
// 屬性（private instance variables）：
//   String owner, int balance
// 行為（public methods）：
//   BankAccount(String owner, int start)
//   void deposit(int amt)
//   boolean withdraw(int amt)
//   int getBalance()`,en:`// Designing BankAccount:
// attributes (private instance variables):
//   String owner, int balance
// behaviors (public methods):
//   BankAccount(String owner, int start)
//   void deposit(int amt)
//   boolean withdraw(int amt)
//   int getBalance()`}},
{n:'3.2',h:{zh:'程式設計的影響',en:'Impact of Program Design'},
p:{zh:'程式會影響真實的人，設計時要負責任。要注意的面向：<b>可靠性</b>（程式在各種輸入下都能正確運作，所以要測試邊界情況）、<b>智慧財產</b>（使用別人的程式碼要遵守授權，例如開源授權，並標註來源）、<b>隱私與安全</b>、<b>無障礙</b>與<b>偏見</b>（程式對不同使用者是否公平）。這個 topic 主要出現在選擇題的情境題。',
en:'Programs affect real people, so design them responsibly. Consider <b>reliability</b> (the program should work for all inputs, so test the edge cases), <b>intellectual property</b> (follow the licence when reusing code, such as an open-source licence, and credit the source), <b>privacy and security</b>, <b>accessibility</b>, and <b>bias</b> (whether the program treats different users fairly). This topic mostly appears as scenario-based multiple-choice questions.'},
code:{zh:`// 可靠性：先想好邊界情況再寫
// average(arr) → arr 是空的怎麼辦？
// withdraw(amt) → amt 是負數怎麼辦？
// 使用開源程式碼 → 註明來源與授權`,en:`// Reliability: think about edge cases first
// average(arr)  -> what if arr is empty?
// withdraw(amt) -> what if amt is negative?
// Reusing open-source code -> credit the source and licence`}},
{n:'3.3',h:{zh:'類別的結構',en:'Anatomy of a Class'},
p:{zh:'AP 要的寫法：instance variables 一律 <code>private</code>，constructor 和 methods 一般是 <code>public</code>。這就是<b>封裝</b>（encapsulation）：外面的程式不能直接改資料，只能透過方法，類別自己決定什麼改法是合法的。FRQ 裡 instance variable 沒寫 private 會被扣分。',
en:'What AP expects: instance variables are always <code>private</code>; constructors and methods are usually <code>public</code>. This is <b>encapsulation</b>: outside code cannot change the data directly, only through methods, so the class decides which changes are allowed. In an FRQ, instance variables that are not private lose points.'},
code:`public class Student {
    private String name;      // instance variables
    private int score;

    public Student(String n) { ... }       // constructor
    public int getScore() { ... }          // accessor
    public void addPoints(int p) { ... }   // mutator
}`,
full:`public class Student {
    private String name;
    private int score;

    public Student(String n) {
        name = n;
        score = 0;
    }

    public String getName() { return name; }
    public int getScore() { return score; }

    public void addPoints(int p) {
        if (p > 0) {             // the class protects its own data
            score += p;
        }
    }

    public String toString() {
        return name + ": " + score;
    }

    public static void main(String[] args) {
        Student s = new Student("Ann");
        s.addPoints(10);
        s.addPoints(-50);        // ignored
        System.out.println(s);   // Ann: 10
        // s.score = 100;        // only legal inside Student
    }
}`},
{n:'3.4',h:{zh:'建構子',en:'Constructors'},
p:{zh:'constructor 名稱和類別一樣，<b>沒有回傳型別</b>（連 void 都不寫），負責設定 instance variables 的初始值。沒有設定到的 instance variable 會拿到預設值：數字 0、boolean false、物件 null。一個類別可以有多個 constructor（多載）。如果完全沒寫 constructor，Java 會自動提供一個沒有參數的。',
en:'A constructor has the same name as the class and <b>no return type</b>, not even void; it sets the initial values of the instance variables. Any instance variable it leaves unset gets a default: 0 for numbers, false for boolean, null for objects. A class may have several overloaded constructors. If you write none at all, Java supplies a no-argument one.'},
code:{zh:`public class Clock {
    private int hour, minute;
    public Clock() { hour = 12; minute = 0; }   // 無參數
    public Clock(int h, int m) { hour = h; minute = m; }
}
public void Clock() { }   // 有 void：這是一般方法，不是 constructor！`,en:`public class Clock {
    private int hour, minute;
    public Clock() { hour = 12; minute = 0; }   // no-argument
    public Clock(int h, int m) { hour = h; minute = m; }
}
public void Clock() { }   // has void: an ordinary method, not a constructor!`},
full:`public class Clock {
    private int hour;
    private int minute;
    private String label;        // never set: defaults to null

    public Clock() {
        hour = 12;
        minute = 0;
    }

    public Clock(int h, int m) {
        hour = h;
        minute = m;
    }

    public String toString() {
        String mm = (minute < 10) ? "0" + minute : "" + minute;
        return hour + ":" + mm + " (" + label + ")";
    }

    public static void main(String[] args) {
        Clock a = new Clock();
        Clock b = new Clock(9, 5);
        System.out.println(a);   // 12:00 (null)
        System.out.println(b);   // 9:05 (null)
    }
}`},
{n:'3.5',h:{zh:'撰寫方法',en:'Methods: How to Write Them'},
p:{zh:'方法標頭：存取修飾字、回傳型別、名稱、參數列表。<b>accessor</b>（getter）回傳資料、不修改；<b>mutator</b>（setter）修改資料，通常是 void。非 void 方法<b>每一條路徑</b>都要 <code>return</code>。<code>toString()</code> 回傳物件的字串表示，<code>println(物件)</code> 會自動呼叫它。',
en:'A method header has an access modifier, return type, name and parameter list. An <b>accessor</b> (getter) returns data without changing it; a <b>mutator</b> (setter) changes data and is usually void. A non-void method must <code>return</code> on <b>every path</b>. <code>toString()</code> returns a string form of the object, and <code>println(object)</code> calls it automatically.'},
code:{zh:`public int getBalance() { return balance; }        // accessor

public void deposit(int amt) { balance += amt; }   // mutator

public boolean withdraw(int amt) {
    if (amt <= balance) {
        balance -= amt;
        return true;
    }
    return false;          // 這條路徑也要 return
}`,en:`public int getBalance() { return balance; }        // accessor

public void deposit(int amt) { balance += amt; }   // mutator

public boolean withdraw(int amt) {
    if (amt <= balance) {
        balance -= amt;
        return true;
    }
    return false;          // this path needs a return too
}`},
full:`public class BankAccount {
    private String owner;
    private int balance;

    public BankAccount(String owner, int start) {
        this.owner = owner;
        balance = start;
    }

    public int getBalance() {
        return balance;
    }

    public void deposit(int amt) {
        balance += amt;
    }

    public boolean withdraw(int amt) {
        if (amt <= balance) {
            balance -= amt;
            return true;
        }
        return false;
    }

    public String toString() {
        return owner + " has $" + balance;
    }

    public static void main(String[] args) {
        BankAccount acc = new BankAccount("Lin", 100);
        acc.deposit(50);
        System.out.println(acc.withdraw(500));  // false
        System.out.println(acc.withdraw(30));   // true
        System.out.println(acc);                // Lin has $120
    }
}`},
{n:'3.6',h:{zh:'傳入與回傳物件的參考',en:'Methods: Passing and Returning References of an Object'},
p:{zh:'把物件傳進方法時，參數拿到的是<b>參考的複本</b>，指向同一個物件，所以方法可以改到物件內容；但把參數指向新物件，不會影響呼叫端。回傳物件也是回傳參考：如果直接回傳內部的可變物件（例如陣列），外面就能繞過封裝去改它。總覽頁追蹤器的「傳值呼叫」範例就在演示這件事。',
en:'When an object is passed to a method, the parameter receives a <b>copy of the reference</b> and points to the same object, so the method can change the object’s contents; pointing the parameter at a new object does not affect the caller. Returning an object also returns a reference: handing back an internal mutable object (such as an array) lets outside code bypass encapsulation. The “Pass by value” example in the overview tracer shows exactly this.'},
code:{zh:`public static void bump(Account acc) {
    acc.deposit(10);          // 改到原本的物件
    acc = new Account(999);   // 只改到參數，呼叫端不受影響
}

public int[] getScores() {
    return scores;            // 危險：外面可以改內部陣列
}`,en:`public static void bump(Account acc) {
    acc.deposit(10);          // changes the caller's object
    acc = new Account(999);   // only the parameter changes
}

public int[] getScores() {
    return scores;            // risky: callers can modify the array
}`},
full:`public class PassReference {
    public static void bump(int n, Account acc) {
        n = n + 10;               // copy of the int: caller unaffected
        acc.deposit(10);          // same object: caller sees it
        acc = new Account(999);   // parameter now points elsewhere
    }

    public static void main(String[] args) {
        int x = 5;
        Account k = new Account(0);
        bump(x, k);
        System.out.println(x);              // 5
        System.out.println(k.getBalance()); // 10
    }
}

class Account {
    private int balance;
    public Account(int start) { balance = start; }
    public void deposit(int amt) { balance += amt; }
    public int getBalance() { return balance; }
}`},
{n:'3.7',h:{zh:'類別變數與類別方法',en:'Class Variables and Methods'},
p:{zh:'<code>static</code> 變數由所有物件共用，只有一份，常用來計算建了幾個物件或存常數。<code>static</code> 方法屬於類別，用類別名稱呼叫；它裡面<b>不能直接用 instance variables 或 instance methods</b>，因為它不屬於任何一個物件，也不能用 <code>this</code>。',
en:'A <code>static</code> variable is shared by all objects; there is only one copy. It is often used to count objects or hold constants. A <code>static</code> method belongs to the class and is called on the class name; it <b>cannot use instance variables or instance methods directly</b>, because it belongs to no particular object, and it cannot use <code>this</code>.'},
code:{zh:`public class Ticket {
    private static int count = 0;  // 全部 Ticket 共用
    private int id;
    public Ticket() {
        count++;
        id = count;
    }
    public static int getCount() { return count; }
    // public static int getId() { return id; }  // 編譯錯誤
}`,en:`public class Ticket {
    private static int count = 0;  // shared by all Tickets
    private int id;
    public Ticket() {
        count++;
        id = count;
    }
    public static int getCount() { return count; }
    // public static int getId() { return id; }  // compile error
}`},
full:`public class Ticket {
    private static int count = 0;
    public static final double PRICE = 2.5;   // class constant
    private int id;

    public Ticket() {
        count++;
        id = count;
    }

    public int getId() { return id; }
    public static int getCount() { return count; }

    public static void main(String[] args) {
        Ticket a = new Ticket();
        Ticket b = new Ticket();
        Ticket c = new Ticket();
        System.out.println(a.getId());          // 1
        System.out.println(c.getId());          // 3
        System.out.println(Ticket.getCount());  // 3
        System.out.println(Ticket.PRICE * Ticket.getCount()); // 7.5
    }
}`},
{n:'3.8',h:{zh:'作用域與存取權限',en:'Scope and Access'},
p:{zh:'<b>作用域</b>是變數能被使用的範圍。區域變數（在方法或區塊裡宣告的）只在那個區塊內有效；參數只在那個方法內有效；instance variables 在整個類別都能用。<code>private</code> 成員只有同一個類別能存取，<code>public</code> 哪裡都能用。區域變數和 instance variable 同名時，方法裡用到的是區域變數。',
en:'<b>Scope</b> is where a variable can be used. A local variable (declared in a method or block) exists only in that block; a parameter only in its method; instance variables throughout the class. <code>private</code> members are accessible only within the same class, <code>public</code> ones everywhere. When a local variable has the same name as an instance variable, the method uses the local one.'},
code:{zh:`public class Counter {
    private int total;               // 整個類別都能用

    public void add(int n) {         // n 只在 add 裡
        for (int i = 0; i < n; i++) {
            total++;                 // i 只在迴圈裡
        }
        // System.out.println(i);    // 編譯錯誤：i 已經離開作用域
    }
}`,en:`public class Counter {
    private int total;               // usable in the whole class

    public void add(int n) {         // n exists only in add
        for (int i = 0; i < n; i++) {
            total++;                 // i exists only in the loop
        }
        // System.out.println(i);    // compile error: i is out of scope
    }
}`},
full:`public class ScopeDemo {
    private int value = 10;            // instance variable

    public void show() {
        int value = 99;                // local variable with the same name
        System.out.println(value);     // 99: the local one wins
        System.out.println(this.value);// 10: the instance variable
    }

    public int sumTo(int n) {
        int sum = 0;
        for (int i = 1; i <= n; i++) {
            sum += i;
        }
        // i is out of scope here; sum and n are still in scope
        return sum;
    }

    public static void main(String[] args) {
        ScopeDemo d = new ScopeDemo();
        d.show();
        System.out.println(d.sumTo(4));   // 10
    }
}`},
{n:'3.9',h:{zh:'this 關鍵字',en:'this Keyword'},
p:{zh:'在實例方法或 constructor 裡，<code>this</code> 指的是「目前這個物件」。最常見的用途：參數和 instance variable 同名時（變數遮蔽，shadowing），用 <code>this.name</code> 指 instance variable。也可以用 <code>this</code> 把目前的物件傳給別的方法。static 方法裡沒有 <code>this</code>。',
en:'Inside an instance method or constructor, <code>this</code> refers to the current object. Its most common use: when a parameter has the same name as an instance variable (shadowing), <code>this.name</code> refers to the instance variable. You can also pass <code>this</code> to another method to hand over the current object. Static methods have no <code>this</code>.'},
code:{zh:`public Student(String name) {
    name = name;       // 錯！兩邊都是參數，instance variable 還是 null
    this.name = name;  // 對
}

public boolean sameScore(Student other) {
    return this.score == other.score;
}`,en:`public Student(String name) {
    name = name;       // wrong: both are the parameter, the field stays null
    this.name = name;  // right
}

public boolean sameScore(Student other) {
    return this.score == other.score;
}`},
full:`public class Player {
    private String name;
    private int score;

    public Player(String name, int score) {
        this.name = name;      // this.name is the instance variable
        this.score = score;
    }

    public boolean beats(Player other) {
        return this.score > other.score;
    }

    public void joinTeam(Team t) {
        t.add(this);           // pass the current object
    }

    public String getName() { return name; }

    public static void main(String[] args) {
        Player a = new Player("Ann", 30);
        Player b = new Player("Bo", 25);
        System.out.println(a.beats(b));   // true
        Team t = new Team();
        a.joinTeam(t);
        System.out.println(t.size());     // 1
    }
}

class Team {
    private java.util.ArrayList<Player> members = new java.util.ArrayList<Player>();
    public void add(Player p) { members.add(p); }
    public int size() { return members.size(); }
}`}],
trap:{zh:['新版考試<b>不考繼承</b>（<code>extends</code>、<code>super</code>、多型），但舊考古題還有，練舊題時可以跳過。','Constructor 寫了 <code>void</code> 就會變成一般方法，不再是 constructor。','FRQ 裡 instance variable 沒寫 <code>private</code> 會被扣分。','方法有宣告回傳型別，每條執行路徑都要有 <code>return</code>。','static 方法裡不能直接用 instance variables，也不能用 <code>this</code>。'],
en:['The revised exam <b>does not test inheritance</b> (<code>extends</code>, <code>super</code>, polymorphism), but older past papers do; skip those questions.','Adding <code>void</code> to a constructor turns it into an ordinary method.','In an FRQ, instance variables that are not <code>private</code> lose points.','If a method declares a return type, every path through it must <code>return</code> a value.','A static method cannot use instance variables directly, and has no <code>this</code>.']},
qs:[
{q:{zh:'下列哪個是 Dog 類別合法的 constructor 宣告？',en:'Which is a valid constructor header for a class named Dog?'},o:['public void Dog(String name)','public Dog(String name)','public dog(String name)','public static Dog(String name)'],a:1,why:{zh:'constructor 名稱必須和類別名稱完全一樣（大小寫也要一樣），而且沒有回傳型別。A 寫了 void，變成一般方法。',en:'A constructor must have exactly the class name, including case, and no return type. A has void, which makes it an ordinary method.'}},
{q:{zh:'執行 new Cat("Mimi") 之後，這個物件的 name 是什麼？',en:'After new Cat("Mimi"), what is the object’s name?'},code:`public class Cat {
    private String name;
    public Cat(String name) {
        name = name;
    }
}`,o:['"Mimi"','null','""',CE],a:1,why:{zh:'兩個 name 都是參數（參數遮住了 instance variable），等於是自己指定給自己。instance variable 維持預設值 null。應該寫 this.name = name;',en:'Both names refer to the parameter, which shadows the instance variable, so it assigns the parameter to itself. The instance variable keeps its default, null. It should be this.name = name;'}},
{q:{zh:'另一個類別寫 Student s = new Student("Ann"); s.score = 100; 會發生什麼？（score 宣告為 private）',en:'Another class runs Student s = new Student("Ann"); s.score = 100; What happens? (score is private)'},o:[{zh:'score 變成 100',en:'score becomes 100'},CE,{zh:'執行時錯誤',en:'Run-time error'},{zh:'score 不變，但不會報錯',en:'score is unchanged, no error'}],a:1,why:{zh:'private 只能在同一個類別內存取，其他類別直接存取 s.score 在編譯時就會出錯。應該透過 public 方法來改。',en:'private members are accessible only inside their own class, so s.score from another class fails to compile. Change it through a public method instead.'}},
{q:{zh:'執行三次 new Ticket() 之後，Ticket.getCount() 回傳多少？（用 3.7 的 Ticket 類別）',en:'After new Ticket() is called three times, what does Ticket.getCount() return? (Use the Ticket class from 3.7.)'},o:['1','3','0',{zh:'每個物件不一樣',en:'Different for each object'}],a:1,why:{zh:'count 是 static，所有 Ticket 物件共用同一份。每次 constructor 執行時加 1，三次後是 3。',en:'count is static, so every Ticket shares one copy. Each constructor call adds 1, so after three it is 3.'}},
{q:{zh:'執行後 p.getX() 回傳多少？',en:'What does p.getX() return?'},code:`Point p = new Point(1, 2);
Point q = p;
q.setX(5);
q = new Point(9, 9);`,o:['1','5','9',CE],a:1,why:{zh:'q = p 讓兩者指向同一個物件，setX(5) 改到的就是 p 的物件。最後一行讓 q 指向新物件，但不影響 p。所以 p.getX() 是 5。',en:'q = p makes both point to the same object, so setX(5) changes p’s object. The last line points q at a new object without affecting p. So p.getX() is 5.'}},
{q:{zh:'呼叫 change(n) 後，main 裡的 n 是多少？',en:'After change(n), what is n in main?'},code:`public static void change(int x) {
    x = x * 2;
}
// main:
int n = 4;
change(n);`,o:['4','8','0',CE],a:0,why:{zh:'Java 傳值。x 只是 n 的複本，改 x 不會影響 n。',en:'Java passes by value. x is a copy of n, so changing x does not affect n.'}},
{q:{zh:'這個類別為什麼不能編譯？',en:'Why does this class fail to compile?'},code:`public class Box {
    private int size;
    public static int doubled() {
        return size * 2;
    }
}`,o:[{zh:'size 沒有初始值',en:'size has no initial value'},{zh:'static 方法不能直接用 instance variable',en:'A static method cannot use an instance variable directly'},{zh:'方法應該是 void',en:'The method should be void'},{zh:'size 應該是 public',en:'size should be public'}],a:1,why:{zh:'doubled 是 static，屬於類別而不屬於任何物件，所以不知道要用哪一個物件的 size。instance variable 有預設值 0，所以 A 不是原因。',en:'doubled is static, so it belongs to the class rather than any object and has no particular object’s size to use. Instance variables default to 0, so A is not the reason.'}},
{q:{zh:'執行後印出什麼？',en:'What is printed?'},code:`public class Test {
    private int n = 5;
    public void run() {
        int n = 7;
        n++;
        System.out.println(this.n + n);
    }
}
// new Test().run();`,o:['12','13','14','16'],a:1,why:{zh:'方法裡宣告了區域變數 n = 7，n++ 改的是區域變數，變成 8。this.n 是 instance variable，還是 5。5 + 8 = 13。',en:'The method declares a local n = 7, and n++ changes that local variable to 8. this.n is the instance variable, still 5. 5 + 8 = 13.'}}]};

/* =================== UNIT 4 =================== */
const U4={id:'ap-unit-4',t:'Data Collections',zh:'陣列、ArrayList 與二維陣列',w:'30–40%',
lessons:[
{n:'4.1',h:{zh:'資料蒐集的倫理與社會議題',en:'Ethical and Social Issues Around Data Collection'},
p:{zh:'程式蒐集和處理資料時要想到：<b>隱私</b>（蒐集的資料是否超過需要、有沒有取得同意）、<b>安全</b>（資料被外洩的風險）、<b>偏見</b>（資料不具代表性時，根據它做的結論或模型會對某些族群不公平）。資料是由人蒐集的，蒐集方式本身就可能帶有偏見。這個 topic 主要出現在選擇題的情境題。',
en:'When a program collects and processes data, consider <b>privacy</b> (is more collected than needed, and was consent given?), <b>security</b> (the risk of a breach) and <b>bias</b> (if the data is not representative, conclusions or models built on it can be unfair to some groups). Data is collected by people, and the way it is collected can itself introduce bias. This topic mostly appears in scenario-based multiple-choice questions.'},
code:{zh:`// 問自己：
// 1. 真的需要這個欄位嗎？（例如生日、位置）
// 2. 使用者知道並同意嗎？
// 3. 資料涵蓋所有族群嗎？還是只來自某些人？
// 4. 外洩的話會傷害誰？`,en:`// Ask yourself:
// 1. Do we really need this field? (birthday, location...)
// 2. Do users know about it and agree?
// 3. Does the data cover everyone, or only some groups?
// 4. Who would be harmed by a leak?`}},
{n:'4.2',h:{zh:'使用資料集入門',en:'Introduction to Using Data Sets'},
p:{zh:'<b>資料集</b>是一群相關的資料，通常一筆一筆存放在陣列或 ArrayList 裡，每一筆可以是一個數字，也可以是一個物件（例如一位學生的紀錄）。處理資料集的步驟：讀入資料、走訪每一筆、依條件篩選或計算（總和、平均、最大值、次數），從中找出規律。',
en:'A <b>data set</b> is a collection of related data, usually stored record by record in an array or ArrayList; each record can be a number or an object (such as one student’s record). Working with a data set means reading the data, traversing every record, and filtering or computing (sum, average, maximum, count) to find patterns.'},
code:{zh:`int[] temps = {28, 31, 33, 29, 35, 30, 27};   // 一週氣溫
int hot = 0;
for (int t : temps) {
    if (t >= 30) hot++;
}
// hot = 4 天`,en:`int[] temps = {28, 31, 33, 29, 35, 30, 27};   // a week of temperatures
int hot = 0;
for (int t : temps) {
    if (t >= 30) hot++;
}
// hot = 4 days`},
full:`public class WeatherData {
    public static void main(String[] args) {
        int[] temps = {28, 31, 33, 29, 35, 30, 27};

        int sum = 0, hot = 0, max = temps[0];
        for (int t : temps) {
            sum += t;
            if (t >= 30) hot++;
            if (t > max) max = t;
        }
        double avg = (double) sum / temps.length;

        System.out.println("Average: " + avg);   // 30.428...
        System.out.println("Hot days: " + hot);  // 4
        System.out.println("Max: " + max);       // 35
    }
}`},
{n:'4.3',h:{zh:'建立與存取陣列',en:'Array Creation and Access'},
p:{zh:'陣列建立後<b>長度固定</b>。用 <code>new int[5]</code> 建立時元素會有預設值：數字 0、boolean false、物件 null。也可以用初始化列表 <code>{3, 1, 4}</code>。合法索引是 0 到 <code>length − 1</code>，超出範圍會丟出 ArrayIndexOutOfBoundsException。陣列的 <code>length</code> 沒有括號。',
en:'An array’s <b>length is fixed</b> once created. With <code>new int[5]</code> the elements get defaults: 0 for numbers, false for boolean, null for objects. You can also use an initialiser list such as <code>{3, 1, 4}</code>. Valid indexes run from 0 to <code>length − 1</code>; going outside throws ArrayIndexOutOfBoundsException. An array’s <code>length</code> has no parentheses.'},
code:{zh:`int[] a = new int[5];          // {0, 0, 0, 0, 0}
String[] names = new String[3];// {null, null, null}
int[] b = {3, 1, 4, 1, 5};
b.length          // 5（沒有括號）
b[0] = 9;         // {9, 1, 4, 1, 5}
b[5]              // ArrayIndexOutOfBoundsException`,en:`int[] a = new int[5];          // {0, 0, 0, 0, 0}
String[] names = new String[3];// {null, null, null}
int[] b = {3, 1, 4, 1, 5};
b.length          // 5 (no parentheses)
b[0] = 9;         // {9, 1, 4, 1, 5}
b[5]              // ArrayIndexOutOfBoundsException`}},
{n:'4.4',h:{zh:'走訪陣列',en:'Array Traversals'},
p:{zh:'一般 for 迴圈用索引走訪，可以讀也可以改元素。<b>for-each</b>（enhanced for）比較簡潔，但迴圈變數只是元素的<b>複本</b>，改它不會改到陣列，而且拿不到索引。要修改元素、需要索引、或只走訪一部分時，用一般 for。',
en:'An indexed for loop can both read and change elements. A <b>for-each</b> (enhanced for) loop is shorter, but its variable is a <b>copy</b> of each element, so changing it does not change the array, and there is no index. Use an indexed loop when you need to modify elements, need the index, or only want part of the array.'},
code:{zh:`for (int i = 0; i < arr.length; i++)
    arr[i] *= 2;            // 改得到

for (int v : arr)
    v *= 2;                 // 改不到，v 是複本

for (int i = arr.length - 1; i >= 0; i--)   // 倒著走
    System.out.print(arr[i]);`,en:`for (int i = 0; i < arr.length; i++)
    arr[i] *= 2;            // changes the array

for (int v : arr)
    v *= 2;                 // no effect: v is a copy

for (int i = arr.length - 1; i >= 0; i--)   // backwards
    System.out.print(arr[i]);`},
full:`public class Traversal {
    public static void main(String[] args) {
        int[] arr = {1, 2, 3};

        for (int v : arr) {
            v *= 10;                       // no effect
        }
        System.out.println(java.util.Arrays.toString(arr)); // [1, 2, 3]

        for (int i = 0; i < arr.length; i++) {
            arr[i] *= 10;
        }
        System.out.println(java.util.Arrays.toString(arr)); // [10, 20, 30]

        for (int i = arr.length - 1; i >= 0; i--) {
            System.out.print(arr[i] + " ");                  // 30 20 10
        }
        System.out.println();
    }
}`},
{n:'4.5',h:{zh:'實作陣列演算法',en:'Implementing Array Algorithms'},
p:{zh:'一定要會的陣列演算法：最大/最小值、總和與平均、計數、判斷是否「至少一個」或「全部」符合、找相鄰元素的關係、判斷有沒有重複、反轉陣列、左移或右移元素。很多 FRQ 第 1、3 題都是這些演算法的組合。',
en:'Array algorithms you must know: maximum/minimum, sum and average, counting, checking whether at least one or all elements meet a condition, comparing neighbouring elements, detecting duplicates, reversing, and shifting elements left or right. Many FRQs combine several of these.'},
code:{zh:`int max = arr[0];                  // 用第一個當初始值
for (int v : arr) if (v > max) max = v;

boolean allPos = true;             // 全部都符合？
for (int v : arr) if (v <= 0) allPos = false;

// 反轉：頭尾交換到中間
for (int i = 0; i < arr.length / 2; i++) {
    int tmp = arr[i];
    arr[i] = arr[arr.length - 1 - i];
    arr[arr.length - 1 - i] = tmp;
}`,en:`int max = arr[0];                  // start from the first value
for (int v : arr) if (v > max) max = v;

boolean allPos = true;             // do all qualify?
for (int v : arr) if (v <= 0) allPos = false;

// reverse: swap ends towards the middle
for (int i = 0; i < arr.length / 2; i++) {
    int tmp = arr[i];
    arr[i] = arr[arr.length - 1 - i];
    arr[arr.length - 1 - i] = tmp;
}`},
full:`import java.util.Arrays;

public class ArrayAlgorithms {
    public static int max(int[] arr) {
        int m = arr[0];
        for (int v : arr) if (v > m) m = v;
        return m;
    }

    public static boolean hasDuplicate(int[] arr) {
        for (int i = 0; i < arr.length; i++)
            for (int j = i + 1; j < arr.length; j++)
                if (arr[i] == arr[j]) return true;
        return false;
    }

    public static int countIncreasing(int[] arr) {
        int c = 0;
        for (int i = 1; i < arr.length; i++)   // compare neighbours
            if (arr[i] > arr[i - 1]) c++;
        return c;
    }

    public static void reverse(int[] arr) {
        for (int i = 0; i < arr.length / 2; i++) {
            int tmp = arr[i];
            arr[i] = arr[arr.length - 1 - i];
            arr[arr.length - 1 - i] = tmp;
        }
    }

    public static void rotateLeft(int[] arr) {
        int first = arr[0];
        for (int i = 0; i < arr.length - 1; i++) arr[i] = arr[i + 1];
        arr[arr.length - 1] = first;
    }

    public static void main(String[] args) {
        int[] a = {4, 7, 2, 9, 7};
        System.out.println(max(a));              // 9
        System.out.println(hasDuplicate(a));     // true
        System.out.println(countIncreasing(a));  // 2
        reverse(a);
        System.out.println(Arrays.toString(a));  // [7, 9, 2, 7, 4]
        rotateLeft(a);
        System.out.println(Arrays.toString(a));  // [9, 2, 7, 4, 7]
    }
}`},
{n:'4.6',h:{zh:'使用文字檔',en:'Using Text Files'},
p:{zh:'用 <code>Scanner</code> 搭配 <code>File</code> 讀文字檔。讀檔可能失敗（檔案不存在），所以方法標頭要加 <code>throws IOException</code>。<code>hasNext()</code> 判斷還有沒有資料，<code>nextInt()</code>、<code>nextDouble()</code>、<code>next()</code>、<code>nextLine()</code> 讀下一筆。讀完要 <code>close()</code>。',
en:'Read a text file with a <code>Scanner</code> wrapped around a <code>File</code>. Reading can fail (the file may not exist), so the method header needs <code>throws IOException</code>. <code>hasNext()</code> checks whether more data remains, and <code>nextInt()</code>, <code>nextDouble()</code>, <code>next()</code> and <code>nextLine()</code> read the next item. Call <code>close()</code> when done.'},
code:{zh:`Scanner sc = new Scanner(new File("scores.txt"));
while (sc.hasNext()) {
    int v = sc.nextInt();
    // 處理 v
}
sc.close();`,en:`Scanner sc = new Scanner(new File("scores.txt"));
while (sc.hasNext()) {
    int v = sc.nextInt();
    // process v
}
sc.close();`},
full:`import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Scanner;

public class ReadScores {
    // scores.txt contains, for example:
    // 88 92 75
    // 64 99
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(new File("scores.txt"));
        ArrayList<Integer> scores = new ArrayList<Integer>();

        while (sc.hasNext()) {
            scores.add(sc.nextInt());
        }
        sc.close();

        int sum = 0;
        for (int s : scores) sum += s;
        System.out.println("Count: " + scores.size());
        System.out.println("Average: " + (double) sum / scores.size());
    }
}`,files:{'scores.txt':'88 92 75\n64 99\n'}},
{n:'4.7',h:{zh:'包裝類別',en:'Wrapper Classes'},
p:{zh:'ArrayList 只能放物件，所以基本型別要用<b>包裝類別</b>：<code>int</code> → <code>Integer</code>、<code>double</code> → <code>Double</code>。Java 會自動轉換：基本型別轉成物件叫 <b>autoboxing</b>，反過來叫 <b>unboxing</b>。<code>Integer.parseInt("42")</code> 可以把字串轉成 int。',
en:'An ArrayList can only hold objects, so primitives go in as <b>wrapper classes</b>: <code>int</code> → <code>Integer</code>, <code>double</code> → <code>Double</code>. Java converts automatically: primitive to object is <b>autoboxing</b>, and the reverse is <b>unboxing</b>. <code>Integer.parseInt("42")</code> turns a string into an int.'},
code:{zh:`Integer a = 5;             // autoboxing
int b = a + 1;             // unboxing，b = 6
Integer.MAX_VALUE          // 2147483647
int n = Integer.parseInt("42");
double d = Double.parseDouble("3.5");
ArrayList<int> x;          // 編譯錯誤，要寫 ArrayList<Integer>`,en:`Integer a = 5;             // autoboxing
int b = a + 1;             // unboxing, b = 6
Integer.MAX_VALUE          // 2147483647
int n = Integer.parseInt("42");
double d = Double.parseDouble("3.5");
ArrayList<int> x;          // compile error: use ArrayList<Integer>`}},
{n:'4.8',h:{zh:'ArrayList 的方法',en:'ArrayList Methods'},
p:{zh:'ArrayList 長度可變，要 <code>import java.util.ArrayList</code>。<code>add(x)</code> 加到最後；<code>add(i, x)</code> 插入，後面的元素往後移；<code>get(i)</code> 取值；<code>set(i, x)</code> 取代並回傳舊值；<code>remove(i)</code> 刪除並回傳被刪的元素，後面往前補；<code>size()</code> 是長度。',
en:'An ArrayList grows and shrinks; import <code>java.util.ArrayList</code>. <code>add(x)</code> appends; <code>add(i, x)</code> inserts and shifts later elements right; <code>get(i)</code> reads; <code>set(i, x)</code> replaces and returns the old value; <code>remove(i)</code> deletes, returns the removed element and shifts later ones left; <code>size()</code> is the length.'},
code:{zh:`ArrayList<Integer> list = new ArrayList<Integer>();
list.add(10); list.add(20); list.add(30);  // [10, 20, 30]
list.add(1, 15);      // [10, 15, 20, 30]  插入
list.set(2, 99);      // [10, 15, 99, 30]  取代，回傳 20
list.remove(0);       // [15, 99, 30]，回傳 10
list.size()           // 3`,en:`ArrayList<Integer> list = new ArrayList<Integer>();
list.add(10); list.add(20); list.add(30);  // [10, 20, 30]
list.add(1, 15);      // [10, 15, 20, 30]  insert
list.set(2, 99);      // [10, 15, 99, 30]  replace, returns 20
list.remove(0);       // [15, 99, 30], returns 10
list.size()           // 3`},
full:`import java.util.ArrayList;

public class ListDemo {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<String>();
        names.add("Ann");
        names.add("Bo");
        names.add("Cy");
        System.out.println(names);          // [Ann, Bo, Cy]

        names.add(1, "Dee");
        System.out.println(names);          // [Ann, Dee, Bo, Cy]

        String old = names.set(2, "Eve");
        System.out.println(old);            // Bo
        System.out.println(names);          // [Ann, Dee, Eve, Cy]

        String gone = names.remove(0);
        System.out.println(gone);           // Ann
        System.out.println(names.get(0));   // Dee
        System.out.println(names.size());   // 3
    }
}`},
{n:'4.9',h:{zh:'走訪 ArrayList',en:'ArrayList Traversals'},
p:{zh:'走訪方式和陣列一樣，但用 <code>size()</code> 和 <code>get(i)</code>。邊走訪邊刪除時，刪掉一個後面的元素會往前補，下一圈 <code>i++</code> 就會跳過一個，所以要<b>倒著走</b>。在 for-each 迴圈裡 add 或 remove 會丟出 ConcurrentModificationException。',
en:'Traverse it like an array, using <code>size()</code> and <code>get(i)</code>. When removing during a traversal, later elements shift left and the next <code>i++</code> skips one, so <b>go backwards</b>. Adding or removing inside a for-each loop throws a ConcurrentModificationException.'},
code:{zh:`// 錯誤：會漏刪
for (int i = 0; i < list.size(); i++)
    if (list.get(i) % 2 == 0) list.remove(i);

// 正確：倒著走
for (int i = list.size() - 1; i >= 0; i--)
    if (list.get(i) % 2 == 0) list.remove(i);

for (int v : list) list.remove(0);   // ConcurrentModificationException`,en:`// wrong: skips elements
for (int i = 0; i < list.size(); i++)
    if (list.get(i) % 2 == 0) list.remove(i);

// right: go backwards
for (int i = list.size() - 1; i >= 0; i--)
    if (list.get(i) % 2 == 0) list.remove(i);

for (int v : list) list.remove(0);   // ConcurrentModificationException`},
full:`import java.util.ArrayList;

public class RemoveEvens {
    public static void main(String[] args) {
        ArrayList<Integer> a = new ArrayList<Integer>();
        ArrayList<Integer> b = new ArrayList<Integer>();
        int[] data = {2, 4, 4, 5};
        for (int v : data) { a.add(v); b.add(v); }

        // Forward: buggy
        for (int i = 0; i < a.size(); i++) {
            if (a.get(i) % 2 == 0) a.remove(i);
        }
        System.out.println(a);   // [4, 5]  (a 4 was skipped)

        // Backward: correct
        for (int i = b.size() - 1; i >= 0; i--) {
            if (b.get(i) % 2 == 0) b.remove(i);
        }
        System.out.println(b);   // [5]
    }
}`},
{n:'4.10',h:{zh:'實作 ArrayList 演算法',en:'Implementing ArrayList Algorithms'},
p:{zh:'陣列的演算法在 ArrayList 上都能用，再加上 ArrayList 才做得到的：篩選並刪除元素、在正確位置插入（保持排序）、把資料從陣列搬進 ArrayList、建立新的結果清單。FRQ 第 3 題（Data Analysis with ArrayList）常考這些，而且清單裡常是物件。',
en:'Every array algorithm works on an ArrayList too, plus some that only an ArrayList allows: filtering out elements, inserting in sorted position, moving data from an array into a list, and building a new result list. FRQ 3 (Data Analysis with ArrayList) often tests these, usually with a list of objects.'},
code:{zh:`// 插入並保持由小到大
int i = 0;
while (i < list.size() && list.get(i) < x) i++;
list.add(i, x);

// 篩選出新的清單
ArrayList<String> longWords = new ArrayList<String>();
for (String w : words)
    if (w.length() > 5) longWords.add(w);`,en:`// insert, keeping ascending order
int i = 0;
while (i < list.size() && list.get(i) < x) i++;
list.add(i, x);

// build a filtered list
ArrayList<String> longWords = new ArrayList<String>();
for (String w : words)
    if (w.length() > 5) longWords.add(w);`},
full:`import java.util.ArrayList;

public class ListAlgorithms {
    public static void insertSorted(ArrayList<Integer> list, int x) {
        int i = 0;
        while (i < list.size() && list.get(i) < x) {
            i++;
        }
        list.add(i, x);
    }

    public static ArrayList<String> longWords(ArrayList<String> words, int min) {
        ArrayList<String> result = new ArrayList<String>();
        for (String w : words) {
            if (w.length() >= min) result.add(w);
        }
        return result;
    }

    public static void removeDuplicates(ArrayList<Integer> list) {
        for (int i = list.size() - 1; i > 0; i--) {
            for (int j = 0; j < i; j++) {
                if (list.get(i).equals(list.get(j))) {
                    list.remove(i);
                    break;
                }
            }
        }
    }

    public static void main(String[] args) {
        ArrayList<Integer> nums = new ArrayList<Integer>();
        nums.add(3); nums.add(8); nums.add(12);
        insertSorted(nums, 9);
        System.out.println(nums);             // [3, 8, 9, 12]

        nums.add(8); nums.add(3);
        removeDuplicates(nums);
        System.out.println(nums);             // [3, 8, 9, 12]

        ArrayList<String> w = new ArrayList<String>();
        w.add("java"); w.add("object"); w.add("loop"); w.add("method");
        System.out.println(longWords(w, 6));  // [object, method]
    }
}`},
{n:'4.11',h:{zh:'建立與存取二維陣列',en:'2D Array Creation and Access'},
p:{zh:'二維陣列是「陣列的陣列」。<code>new int[3][4]</code> 是 3 列（rows）4 行（columns）。<code>m[r][c]</code> 先列後行。<code>m.length</code> 是列數，<code>m[0].length</code> 是行數。AP 只考每一列長度相同的矩形陣列。',
en:'A 2D array is an array of arrays. <code>new int[3][4]</code> has 3 rows and 4 columns. <code>m[r][c]</code> is row first, then column. <code>m.length</code> is the number of rows and <code>m[0].length</code> the number of columns. AP only uses rectangular arrays, where every row has the same length.'},
code:{zh:`int[][] m = { {1, 2, 3},
              {4, 5, 6} };
m.length      // 2 列
m[0].length   // 3 行
m[1][2]       // 6
m[0][1] = 9;  // { {1, 9, 3}, {4, 5, 6} }
int[][] g = new int[3][4];   // 全部是 0`,en:`int[][] m = { {1, 2, 3},
              {4, 5, 6} };
m.length      // 2 rows
m[0].length   // 3 columns
m[1][2]       // 6
m[0][1] = 9;  // { {1, 9, 3}, {4, 5, 6} }
int[][] g = new int[3][4];   // all zeros`}},
{n:'4.12',h:{zh:'走訪二維陣列',en:'2D Array Traversals'},
p:{zh:'<b>row-major</b>（列優先）：外圈跑列、內圈跑行，一列一列由左到右，這是最常見的。<b>column-major</b>（行優先）：外圈跑行、內圈跑列，一行一行由上到下。也可以用巢狀 for-each：外層拿到的是一整列（一維陣列）。',
en:'<b>Row-major</b> order: the outer loop goes over rows and the inner over columns, left to right one row at a time; this is the most common. <b>Column-major</b> order: the outer loop goes over columns and the inner over rows, top to bottom one column at a time. Nested for-each also works: the outer variable is a whole row (a 1D array).'},
code:{zh:`// row-major
for (int r = 0; r < m.length; r++)
    for (int c = 0; c < m[0].length; c++)
        System.out.print(m[r][c]);

// column-major
for (int c = 0; c < m[0].length; c++)
    for (int r = 0; r < m.length; r++)
        System.out.print(m[r][c]);

// 巢狀 for-each
for (int[] row : m)
    for (int v : row) sum += v;`,en:`// row-major
for (int r = 0; r < m.length; r++)
    for (int c = 0; c < m[0].length; c++)
        System.out.print(m[r][c]);

// column-major
for (int c = 0; c < m[0].length; c++)
    for (int r = 0; r < m.length; r++)
        System.out.print(m[r][c]);

// nested for-each
for (int[] row : m)
    for (int v : row) sum += v;`},
full:`public class Grid {
    public static void main(String[] args) {
        int[][] m = { {1, 2, 3},
                      {4, 5, 6} };

        System.out.print("Row-major: ");
        for (int r = 0; r < m.length; r++)
            for (int c = 0; c < m[0].length; c++)
                System.out.print(m[r][c] + " ");      // 1 2 3 4 5 6
        System.out.println();

        System.out.print("Column-major: ");
        for (int c = 0; c < m[0].length; c++)
            for (int r = 0; r < m.length; r++)
                System.out.print(m[r][c] + " ");      // 1 4 2 5 3 6
        System.out.println();

        int sum = 0;
        for (int[] row : m)
            for (int v : row)
                sum += v;
        System.out.println("Sum: " + sum);            // 21
    }
}`},
{n:'4.13',h:{zh:'實作二維陣列演算法',en:'Implementing 2D Array Algorithms'},
p:{zh:'常考：每一列或每一行的總和、整個陣列的最大值、計數、對角線、檢查某一列是否全部符合、把一列拿出來當一維陣列處理。FRQ 第 4 題固定是二維陣列。算某一行的總和時，固定 c、讓 r 跑。',
en:'Common tasks: the sum of each row or column, the maximum of the whole grid, counting, the diagonal, checking whether a whole row meets a condition, and treating one row as a 1D array. FRQ 4 is always a 2D array question. To total one column, fix c and let r vary.'},
code:{zh:`// 第 c 行的總和
int colSum = 0;
for (int r = 0; r < m.length; r++)
    colSum += m[r][c];

// 主對角線（方陣）
for (int i = 0; i < m.length; i++)
    diag += m[i][i];`,en:`// sum of column c
int colSum = 0;
for (int r = 0; r < m.length; r++)
    colSum += m[r][c];

// main diagonal (square grid)
for (int i = 0; i < m.length; i++)
    diag += m[i][i];`},
full:`public class GridAlgorithms {
    public static int[] rowSums(int[][] m) {
        int[] sums = new int[m.length];
        for (int r = 0; r < m.length; r++)
            for (int c = 0; c < m[0].length; c++)
                sums[r] += m[r][c];
        return sums;
    }

    public static int colSum(int[][] m, int c) {
        int s = 0;
        for (int r = 0; r < m.length; r++) s += m[r][c];
        return s;
    }

    public static int max(int[][] m) {
        int best = m[0][0];
        for (int[] row : m)
            for (int v : row)
                if (v > best) best = v;
        return best;
    }

    public static boolean rowAllPositive(int[][] m, int r) {
        for (int v : m[r]) if (v <= 0) return false;
        return true;
    }

    public static void main(String[] args) {
        int[][] m = { {3, -1, 4},
                      {1,  5, 9},
                      {2,  6, 5} };
        System.out.println(java.util.Arrays.toString(rowSums(m))); // [6, 15, 13]
        System.out.println(colSum(m, 1));          // 10
        System.out.println(max(m));                // 9
        System.out.println(rowAllPositive(m, 0));  // false
        System.out.println(rowAllPositive(m, 1));  // true
    }
}`},
{n:'4.14',h:{zh:'搜尋演算法',en:'Searching Algorithms'},
p:{zh:'<b>線性搜尋</b>（linear search）從頭到尾一個一個比，找到就回傳位置，找不到回傳 −1。資料不用先排序，陣列、ArrayList、二維陣列都能用。最多要比 n 次。找到時要馬上 return，不然會被後面的結果蓋掉。',
en:'<b>Linear search</b> checks each element from start to end, returning the index when found and −1 otherwise. The data does not need to be sorted, and it works on arrays, ArrayLists and 2D arrays. It takes at most n comparisons. Return as soon as you find a match, or later matches will overwrite it.'},
code:`public static int linearSearch(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}`,
full:`import java.util.ArrayList;

public class LinearSearch {
    public static int search(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) return i;
        }
        return -1;
    }

    public static int search(ArrayList<String> list, String target) {
        for (int i = 0; i < list.size(); i++) {
            if (list.get(i).equals(target)) return i;   // equals for objects
        }
        return -1;
    }

    public static boolean contains(int[][] m, int target) {
        for (int[] row : m)
            for (int v : row)
                if (v == target) return true;
        return false;
    }

    public static void main(String[] args) {
        int[] a = {8, 3, 7, 3};
        System.out.println(search(a, 3));    // 1 (the first 3)
        System.out.println(search(a, 5));    // -1

        ArrayList<String> names = new ArrayList<String>();
        names.add("Ann"); names.add("Bo");
        System.out.println(search(names, "Bo"));   // 1

        int[][] g = { {1, 2}, {3, 4} };
        System.out.println(contains(g, 4));  // true
    }
}`},
{n:'4.15',h:{zh:'排序演算法',en:'Sorting Algorithms'},
p:{zh:'<b>選擇排序</b>（selection sort）：每一輪從剩下的元素找出最小的，和目前位置交換。<b>插入排序</b>（insertion sort）：把每個元素往前插入到前面已排好的部分，比它大的往後移。考試常問「跑完第 k 輪後陣列長什麼樣子」，所以要會手動追蹤。',
en:'<b>Selection sort</b>: on each pass, find the smallest remaining element and swap it into the current position. <b>Insertion sort</b>: take each element and insert it into the sorted part before it, shifting larger elements right. Exam questions often ask what the array looks like after pass k, so practise tracing by hand.'},
code:{zh:`// 選擇排序
for (int i = 0; i < arr.length - 1; i++) {
    int min = i;
    for (int j = i + 1; j < arr.length; j++)
        if (arr[j] < arr[min]) min = j;
    int tmp = arr[i]; arr[i] = arr[min]; arr[min] = tmp;
}
// {5, 2, 8, 1} → 第 1 輪後 {1, 2, 8, 5}`,en:`// selection sort
for (int i = 0; i < arr.length - 1; i++) {
    int min = i;
    for (int j = i + 1; j < arr.length; j++)
        if (arr[j] < arr[min]) min = j;
    int tmp = arr[i]; arr[i] = arr[min]; arr[min] = tmp;
}
// {5, 2, 8, 1} -> after pass 1: {1, 2, 8, 5}`},
full:`import java.util.Arrays;

public class Sorts {
    public static void selectionSort(int[] arr) {
        for (int i = 0; i < arr.length - 1; i++) {
            int min = i;
            for (int j = i + 1; j < arr.length; j++) {
                if (arr[j] < arr[min]) min = j;
            }
            int tmp = arr[i];
            arr[i] = arr[min];
            arr[min] = tmp;
            System.out.println("pass " + (i + 1) + ": " + Arrays.toString(arr));
        }
    }

    public static void insertionSort(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];     // shift right
                j--;
            }
            arr[j + 1] = key;
            System.out.println("pass " + i + ": " + Arrays.toString(arr));
        }
    }

    public static void main(String[] args) {
        selectionSort(new int[] {5, 2, 8, 1});
        // pass 1: [1, 2, 8, 5]
        // pass 2: [1, 2, 8, 5]
        // pass 3: [1, 2, 5, 8]
        insertionSort(new int[] {5, 2, 8, 1});
        // pass 1: [2, 5, 8, 1]
        // pass 2: [2, 5, 8, 1]
        // pass 3: [1, 2, 5, 8]
    }
}`},
{n:'4.16',h:{zh:'遞迴',en:'Recursion'},
p:{zh:'<b>遞迴方法</b>會呼叫自己。一定要有<b>基本情況</b>（base case），在那裡直接回傳、不再呼叫自己；每次遞迴呼叫都要更接近基本情況，否則會無限呼叫，最後 StackOverflowError。AP 只在<b>選擇題</b>考遞迴，主要是追蹤程式碼、算出回傳值，不用自己寫。',
en:'A <b>recursive method</b> calls itself. It must have a <b>base case</b> that returns without calling itself again, and every recursive call must move closer to it; otherwise the calls never stop and you get a StackOverflowError. AP tests recursion <b>only in multiple choice</b>, mainly by asking you to trace code and find the return value, not to write it.'},
code:{zh:`public static int fact(int n) {
    if (n <= 1) return 1;          // 基本情況
    return n * fact(n - 1);        // 遞迴呼叫
}
// fact(4) = 4 * fact(3)
//         = 4 * 3 * fact(2)
//         = 4 * 3 * 2 * fact(1)
//         = 4 * 3 * 2 * 1 = 24`,en:`public static int fact(int n) {
    if (n <= 1) return 1;          // base case
    return n * fact(n - 1);        // recursive call
}
// fact(4) = 4 * fact(3)
//         = 4 * 3 * fact(2)
//         = 4 * 3 * 2 * fact(1)
//         = 4 * 3 * 2 * 1 = 24`},
full:`public class RecursionDemo {
    public static int fact(int n) {
        if (n <= 1) return 1;
        return n * fact(n - 1);
    }

    public static int sumDigits(int n) {
        if (n < 10) return n;
        return n % 10 + sumDigits(n / 10);
    }

    public static String reverse(String s) {
        if (s.length() <= 1) return s;
        return reverse(s.substring(1)) + s.substring(0, 1);
    }

    public static void countdown(int n) {
        if (n == 0) {
            System.out.println("Go!");
            return;
        }
        System.out.print(n + " ");
        countdown(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(fact(4));          // 24
        System.out.println(sumDigits(1234));  // 10
        System.out.println(reverse("java"));  // avaj
        countdown(3);                         // 3 2 1 Go!
    }
}`},
{n:'4.17',h:{zh:'遞迴搜尋與排序',en:'Recursive Searching and Sorting'},
p:{zh:'<b>二分搜尋</b>（binary search）只能用在<b>已排序</b>的資料：每次看中間那個，目標比較小就往左半找、比較大就往右半找，每次排除一半，所以比線性搜尋快很多（1000 筆大約 10 次）。<b>合併排序</b>（merge sort）把陣列切成兩半、分別遞迴排序，再把兩個排好的部分合併。這兩個都只考追蹤，例如「找到目標前看過哪些元素」。',
en:'<b>Binary search</b> works only on <b>sorted</b> data: look at the middle element, search the left half if the target is smaller and the right half if larger. Each step discards half the data, so it is far faster than linear search (about 10 steps for 1000 items). <b>Merge sort</b> splits the array in half, sorts each half recursively, then merges the two sorted halves. Both are tested by tracing, for example “which elements are examined before the target is found?”'},
code:{zh:`public static int binarySearch(int[] arr, int target, int lo, int hi) {
    if (lo > hi) return -1;              // 找不到
    int mid = (lo + hi) / 2;
    if (arr[mid] == target) return mid;
    if (target < arr[mid])
        return binarySearch(arr, target, lo, mid - 1);  // 左半
    return binarySearch(arr, target, mid + 1, hi);      // 右半
}`,en:`public static int binarySearch(int[] arr, int target, int lo, int hi) {
    if (lo > hi) return -1;              // not found
    int mid = (lo + hi) / 2;
    if (arr[mid] == target) return mid;
    if (target < arr[mid])
        return binarySearch(arr, target, lo, mid - 1);  // left half
    return binarySearch(arr, target, mid + 1, hi);      // right half
}`},
full:`import java.util.Arrays;

public class RecursiveSearchSort {
    public static int binarySearch(int[] arr, int target, int lo, int hi) {
        if (lo > hi) return -1;
        int mid = (lo + hi) / 2;
        System.out.println("checking index " + mid + " (" + arr[mid] + ")");
        if (arr[mid] == target) return mid;
        if (target < arr[mid]) return binarySearch(arr, target, lo, mid - 1);
        return binarySearch(arr, target, mid + 1, hi);
    }

    public static void mergeSort(int[] arr, int lo, int hi) {
        if (lo >= hi) return;               // 0 or 1 element: sorted
        int mid = (lo + hi) / 2;
        mergeSort(arr, lo, mid);
        mergeSort(arr, mid + 1, hi);
        merge(arr, lo, mid, hi);
    }

    private static void merge(int[] arr, int lo, int mid, int hi) {
        int[] tmp = new int[hi - lo + 1];
        int i = lo, j = mid + 1, k = 0;
        while (i <= mid && j <= hi) {
            if (arr[i] <= arr[j]) tmp[k++] = arr[i++];
            else tmp[k++] = arr[j++];
        }
        while (i <= mid) tmp[k++] = arr[i++];
        while (j <= hi) tmp[k++] = arr[j++];
        for (k = 0; k < tmp.length; k++) arr[lo + k] = tmp[k];
    }

    public static void main(String[] args) {
        int[] sorted = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
        System.out.println(binarySearch(sorted, 23, 0, sorted.length - 1));
        // checking index 4 (16)
        // checking index 7 (56)
        // checking index 5 (23)
        // 5

        int[] a = {38, 27, 43, 3, 9, 82, 10};
        mergeSort(a, 0, a.length - 1);
        System.out.println(Arrays.toString(a));  // [3, 9, 10, 27, 38, 43, 82]
    }
}`}],
trap:{zh:['長度三種寫法要分清楚：陣列 <code>arr.length</code>、字串 <code>s.length()</code>、ArrayList <code>list.size()</code>。','Python 的 list 可以用負數索引，Java 不行，<code>arr[-1]</code> 會直接出錯。','<code>ArrayList&lt;int&gt;</code> 會編譯錯誤，要寫 <code>ArrayList&lt;Integer&gt;</code>。','<code>list.remove(1)</code> 是刪掉索引 1 的元素，不是刪掉數值 1。','二分搜尋只能用在已排序的資料上。'],
en:['Three ways to get a length: arrays use <code>arr.length</code>, strings <code>s.length()</code>, ArrayLists <code>list.size()</code>.','Python lists accept negative indexes; Java does not, and <code>arr[-1]</code> throws an exception.','<code>ArrayList&lt;int&gt;</code> does not compile; write <code>ArrayList&lt;Integer&gt;</code>.','<code>list.remove(1)</code> removes the element at index 1, not the value 1.','Binary search only works on sorted data.']},
qs:[
{q:{zh:'執行後 list 是什麼？',en:'What is list afterwards?'},code:{zh:`// list 一開始是 [2, 4, 4, 5]
for (int i = 0; i < list.size(); i++)
    if (list.get(i) % 2 == 0)
        list.remove(i);`,en:`// list starts as [2, 4, 4, 5]
for (int i = 0; i < list.size(); i++)
    if (list.get(i) % 2 == 0)
        list.remove(i);`},o:['[5]','[4, 5]','[4, 4, 5]','IndexOutOfBoundsException'],a:1,why:{zh:'i=0：刪掉 2，變 [4,4,5]；i=1：get(1) 是第二個 4，刪掉，變 [4,5]；i=2：size 是 2，迴圈結束。第一個 4 被跳過了。',en:'i=0: remove 2, giving [4,4,5]. i=1: get(1) is the second 4, removed, giving [4,5]. i=2: size is 2, so the loop ends. The first 4 was skipped.'}},
{q:{zh:'執行後 list 是什麼？',en:'What is list afterwards?'},code:{zh:`// list 一開始是 [10, 20, 30]
list.add(1, 15);
list.set(2, 99);`,en:`// list starts as [10, 20, 30]
list.add(1, 15);
list.set(2, 99);`},o:['[10, 15, 99, 30]','[10, 99, 20, 30]','[15, 99, 30]','[10, 15, 20, 99]'],a:0,why:{zh:'add(1, 15) 插入：[10, 15, 20, 30]。set(2, 99) 把索引 2 的 20 換掉：[10, 15, 99, 30]。',en:'add(1, 15) inserts: [10, 15, 20, 30]. set(2, 99) replaces the 20 at index 2: [10, 15, 99, 30].'}},
{q:{zh:'執行後 names[1] 是什麼？',en:'What is names[1]?'},code:`String[] names = new String[3];
names[0] = "Lin";`,o:['""','"Lin"','null',CE],a:2,why:{zh:'物件陣列的預設值是 null。只有 names[0] 被指定了值。',en:'Elements of an object array default to null. Only names[0] was assigned.'}},
{q:{zh:'執行後 m.length 和 m[0].length 分別是多少？',en:'What are m.length and m[0].length?'},code:'int[][] m = new int[3][4];',o:[{zh:'3 和 4',en:'3 and 4'},{zh:'4 和 3',en:'4 and 3'},{zh:'12 和 4',en:'12 and 4'},{zh:'3 和 3',en:'3 and 3'}],a:0,why:{zh:'new int[列][行]。m.length 是列數 3，m[0].length 是第 0 列有幾個元素，也就是 4。',en:'new int[rows][columns]. m.length is the number of rows, 3; m[0].length is the length of row 0, which is 4.'}},
{q:{zh:'這段程式最後回傳什麼？',en:'What does this code return?'},code:`int[] arr = {3, 8, 2, 8};
int idx = -1;
for (int i = 0; i < arr.length; i++)
    if (arr[i] == 8) idx = i;
return idx;`,o:['1','3','-1','8'],a:1,why:{zh:'找到 8 時沒有 break，所以會繼續跑下去，idx 會被最後一個 8 的位置覆蓋，最後是 3。要找第一個就要找到時直接 return i。',en:'Nothing stops the loop when an 8 is found, so idx is overwritten by the position of the last 8: 3. To find the first one, return i as soon as it matches.'}},
{q:{zh:'執行後陣列 a 是什麼？',en:'What is array a afterwards?'},code:`int[] a = {1, 2, 3};
for (int v : a)
    v = v * 10;`,o:['{10, 20, 30}','{1, 2, 3}','{0, 0, 0}',CE],a:1,why:{zh:'for-each 的 v 只是每個元素的複本，改 v 不會改到陣列。要改陣列就要用一般 for 迴圈和 a[i]。',en:'In a for-each loop v is a copy of each element, so changing v leaves the array alone. To change the array, use an indexed for loop and a[i].'}},
{q:{zh:'mystery(5) 回傳多少？',en:'What does mystery(5) return?'},code:`public static int mystery(int n) {
    if (n == 0) return 0;
    return n + mystery(n - 2);
}`,o:['15','9',{zh:'無限遞迴（StackOverflowError）',en:'Infinite recursion (StackOverflowError)'},'5'],a:2,why:{zh:'5 → 3 → 1 → −1 → −3 …，n 從來不會剛好等於 0，所以永遠到不了基本情況。基本情況寫 n <= 0 才對。',en:'5 → 3 → 1 → −1 → −3 …: n is never exactly 0, so the base case is never reached. The base case should be n <= 0.'}},
{q:{zh:'在 {2, 5, 8, 12, 16, 23, 38, 56, 72, 91} 中用二分搜尋找 23（mid = (lo + hi) / 2），依序會檢查哪些值？',en:'Binary search for 23 in {2, 5, 8, 12, 16, 23, 38, 56, 72, 91} with mid = (lo + hi) / 2. Which values are examined, in order?'},o:['16, 56, 23','16, 38, 23','2, 5, 8, 12, 16, 23','23'],a:0,why:{zh:'lo=0, hi=9 → mid=4（16），23 比較大，往右；lo=5, hi=9 → mid=7（56），23 比較小，往左；lo=5, hi=6 → mid=5（23），找到。',en:'lo=0, hi=9 → mid=4 (16); 23 is larger, go right. lo=5, hi=9 → mid=7 (56); 23 is smaller, go left. lo=5, hi=6 → mid=5 (23): found.'}},
{q:{zh:'對 {5, 2, 8, 1} 做選擇排序（每輪把最小的換到前面），第一輪結束後陣列是什麼？',en:'Selection sort (swap the smallest remaining element to the front) on {5, 2, 8, 1}. What is the array after the first pass?'},o:['{1, 2, 8, 5}','{2, 5, 8, 1}','{1, 5, 2, 8}','{1, 2, 5, 8}'],a:0,why:{zh:'第一輪找出全部裡最小的 1，和索引 0 的 5 交換，得到 {1, 2, 8, 5}。B 是插入排序第一輪的結果。',en:'Pass one finds the smallest value, 1, and swaps it with the 5 at index 0, giving {1, 2, 8, 5}. B is what insertion sort gives after its first pass.'}},
{q:{zh:'哪一個敘述正確？',en:'Which statement is true?'},code:'ArrayList<Integer> list = new ArrayList<Integer>();',o:[{zh:'list.add(5) 會編譯錯誤，因為 5 是 int',en:'list.add(5) fails to compile because 5 is an int'},{zh:'int x = list.get(0); 可以編譯（unboxing）',en:'int x = list.get(0); compiles (unboxing)'},{zh:'list.length 是 0',en:'list.length is 0'},{zh:'list.get(0) 會回傳 0',en:'list.get(0) returns 0'}],a:1,why:{zh:'Integer 和 int 之間會自動轉換，所以 A 錯、B 對。ArrayList 用 size() 不是 length。空的清單 get(0) 會丟出 IndexOutOfBoundsException，不會回傳 0。',en:'Java converts between Integer and int automatically, so A is false and B is true. ArrayList uses size(), not length. get(0) on an empty list throws an IndexOutOfBoundsException rather than returning 0.'}}]};

window.AP_UNITS.push(U3,U4);
})();
