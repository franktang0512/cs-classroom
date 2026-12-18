/* AP CSA 課程內容 — 依 College Board AP CSA Course and Exam Description（2025 秋季生效）的 topic 編號
   每個 lesson：n 編號、h 標題、p 說明、code 精簡程式片段、full 完整程式（可選，會開在浮動視窗）
   文字可寫成 {zh:'…', en:'…'}；只寫字串就是兩種語言共用。 */
(function(){
const CE={zh:'編譯錯誤',en:'Compile-time error'};

/* =================== UNIT 1 =================== */
const U1={id:'ap-unit-1',t:'Using Objects and Methods',zh:'使用物件與方法',w:'15–25%',
lessons:[
{n:'1.1',h:{zh:'演算法、程式與編譯器',en:'Introduction to Algorithms, Programming, and Compilers'},
p:{zh:'<b>演算法</b>是解決問題的一連串步驟；<b>程式</b>是用程式語言寫出來的演算法。Java 原始碼（.java）先由<b>編譯器</b>轉成 bytecode，再由 JVM 執行。錯誤分三種：<b>語法錯誤</b>（編譯時就被抓到）、<b>執行時錯誤</b>（跑到一半丟出 exception）、<b>邏輯錯誤</b>（能跑，但答案不對）。',
en:'An <b>algorithm</b> is a sequence of steps that solves a problem; a <b>program</b> is an algorithm written in a programming language. Java source code (.java) is turned into bytecode by the <b>compiler</b> and then run by the JVM. There are three kinds of error: <b>syntax errors</b> (caught when compiling), <b>run-time errors</b> (an exception is thrown while running) and <b>logic errors</b> (the program runs but gives the wrong answer).'},
code:{zh:`System.out.println("Hi")    // 語法錯誤：少了分號
int x = 5 / 0;              // 執行時錯誤：ArithmeticException
double avg = a + b / 2;     // 邏輯錯誤：應該是 (a + b) / 2`,en:`System.out.println("Hi")    // syntax error: missing semicolon
int x = 5 / 0;              // run-time error: ArithmeticException
double avg = a + b / 2;     // logic error: should be (a + b) / 2`},
full:`public class HelloWorld {
    // Every Java program starts running at main
    public static void main(String[] args) {
        System.out.println("Hello, AP CSA!");
        System.out.println("Java code is compiled, then run.");
    }
}`},
{n:'1.2',h:{zh:'變數與資料型別',en:'Variables and Data Types'},
p:{zh:'變數是有名字的儲存空間，宣告時要寫型別。AP 會考的基本型別（primitive）是 <code>int</code>、<code>double</code>、<code>boolean</code>，變數裡直接存值。<code>String</code> 和所有用 <code>new</code> 建出來的東西都是物件，變數裡存的是<b>參考</b>。參考型別的變數可以是 <code>null</code>，表示沒有指向任何物件。',
en:'A variable is a named storage location, declared with a type. The primitive types on the AP exam are <code>int</code>, <code>double</code> and <code>boolean</code>; the variable holds the value itself. A <code>String</code>, and anything created with <code>new</code>, is an object, and the variable holds a <b>reference</b> to it. A reference variable can be <code>null</code>, meaning it refers to no object.'},
code:{zh:`int age = 17;            // 直接存 17
double gpa = 3.8;
boolean done = false;
String name = "Mei";       // name 指向一個 String 物件
String nothing = null;     // 沒有指向任何物件
final int MAX = 100;       // final：常數，之後不能改`,en:`int age = 17;            // holds 17 directly
double gpa = 3.8;
boolean done = false;
String name = "Mei";       // name refers to a String object
String nothing = null;     // refers to no object
final int MAX = 100;       // final: a constant, cannot change`},
full:`public class Variables {
    public static void main(String[] args) {
        int age = 17;
        double gpa = 3.8;
        boolean graduated = false;
        String name = "Mei";
        final int MAX_SCORE = 100;

        System.out.println(name + " is " + age);
        System.out.println("GPA: " + gpa);
        System.out.println("Graduated? " + graduated);
        System.out.println("Max score: " + MAX_SCORE);
        // MAX_SCORE = 90;   // would not compile: final
    }
}`},
{n:'1.3',h:{zh:'運算式與輸出',en:'Expressions and Output'},
p:{zh:'算術運算子有 <code>+ - * / %</code>，先乘除餘、後加減，同級由左往右。兩個 <code>int</code> 相除結果還是 <code>int</code>，小數<b>直接捨去</b>。<code>System.out.print</code> 不換行，<code>println</code> 會換行。字串裡用跳脫字元：<code>\\"</code> 雙引號、<code>\\\\</code> 反斜線、<code>\\n</code> 換行。',
en:'The arithmetic operators are <code>+ - * / %</code>; *, / and % come before + and −, and operators of equal precedence go left to right. Dividing two <code>int</code>s gives an <code>int</code>, with the fractional part <b>truncated</b>. <code>System.out.print</code> stays on the same line; <code>println</code> ends the line. Inside strings use escape sequences: <code>\\"</code> for a quote, <code>\\\\</code> for a backslash, <code>\\n</code> for a new line.'},
code:{zh:`7 / 2           // 3
7.0 / 2         // 3.5
17 % 5          // 2（餘數）
2 + 3 * 4       // 14
System.out.print("A");
System.out.println("B");   // 印出 AB 後換行
System.out.println("He said \\"hi\\"");`,en:`7 / 2           // 3
7.0 / 2         // 3.5
17 % 5          // 2 (remainder)
2 + 3 * 4       // 14
System.out.print("A");
System.out.println("B");   // prints AB, then a new line
System.out.println("He said \\"hi\\"");`},
full:`public class Expressions {
    public static void main(String[] args) {
        System.out.println(7 / 2);        // 3
        System.out.println(7.0 / 2);      // 3.5
        System.out.println(17 % 5);       // 2
        System.out.println(2 + 3 * 4);    // 14
        System.out.println((2 + 3) * 4);  // 20

        System.out.print("Same ");
        System.out.println("line");
        System.out.println("Tab:\\tA\\nNew line");
        System.out.println("Quote: \\"Java\\"  Backslash: \\\\");
    }
}`},
{n:'1.4',h:{zh:'指定敘述與輸入',en:'Assignment Statements and Input'},
p:{zh:'<code>=</code> 是「把右邊的值存到左邊」，不是數學的等於。右邊先算完才存，所以 <code>x = x + 1</code> 是合法的。從鍵盤讀入資料用 <code>Scanner</code>：<code>nextInt()</code>、<code>nextDouble()</code>、<code>nextLine()</code>。',
en:'<code>=</code> means “store the value on the right in the variable on the left”, not mathematical equality. The right side is evaluated first, so <code>x = x + 1</code> is fine. To read keyboard input, use a <code>Scanner</code> with <code>nextInt()</code>, <code>nextDouble()</code> or <code>nextLine()</code>.'},
code:{zh:`int x = 5;
x = x + 1;          // x 變成 6
int a = 1, b = 2;
a = b;              // a 是 2
b = 10;             // a 還是 2，不會跟著變

Scanner sc = new Scanner(System.in);
int n = sc.nextInt();`,en:`int x = 5;
x = x + 1;          // x is now 6
int a = 1, b = 2;
a = b;              // a is 2
b = 10;             // a is still 2

Scanner sc = new Scanner(System.in);
int n = sc.nextInt();`},
full:`import java.util.Scanner;

public class ReadInput {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Your name: ");
        String name = sc.nextLine();

        System.out.print("Your age: ");
        int age = sc.nextInt();

        int nextYear = age + 1;
        System.out.println("Hi " + name + ", next year you will be " + nextYear);
        sc.close();
    }
}`,input:'Mei\n16\n'},
{n:'1.5',h:{zh:'轉型與數值範圍',en:'Casting and Range of Variables'},
p:{zh:'<code>(int)</code> 把 double 轉成 int，<b>直接截掉</b>小數；<code>(double)</code> 把 int 轉成 double。int 轉 double 會自動發生（widening）。<code>int</code> 有範圍：<code>Integer.MAX_VALUE</code> 是 2147483647，超過會<b>溢位</b>（overflow）繞回負數。double 也有<b>捨入誤差</b>，例如 0.1 + 0.2 不完全等於 0.3。',
en:'<code>(int)</code> converts a double to an int by <b>truncating</b>; <code>(double)</code> converts an int to a double. int-to-double happens automatically (widening). An <code>int</code> has a limited range: <code>Integer.MAX_VALUE</code> is 2147483647, and going past it <b>overflows</b> to a negative number. doubles have <b>round-off error</b>: 0.1 + 0.2 is not exactly 0.3.'},
code:{zh:`(int) 3.99          // 3，直接截掉
(double) 7 / 2      // 3.5，先轉型再除
(double) (7 / 2)    // 3.0，先整數除完才轉
(int) (x + 0.5)     // 正數四捨五入
Integer.MAX_VALUE + 1   // -2147483648（溢位）`,en:`(int) 3.99          // 3, truncated
(double) 7 / 2      // 3.5, cast first, then divide
(double) (7 / 2)    // 3.0, integer division first
(int) (x + 0.5)     // round a positive number
Integer.MAX_VALUE + 1   // -2147483648 (overflow)`},
full:`public class Casting {
    public static void main(String[] args) {
        double price = 3.99;
        int whole = (int) price;
        System.out.println(whole);                 // 3

        int total = 7, count = 2;
        System.out.println(total / count);         // 3
        System.out.println((double) total / count);// 3.5

        double x = 2.6;
        System.out.println((int) (x + 0.5));       // 3 (rounded)

        int big = Integer.MAX_VALUE;
        System.out.println(big);                   // 2147483647
        System.out.println(big + 1);               // -2147483648
        System.out.println(0.1 + 0.2);             // 0.30000000000000004
    }
}`},
{n:'1.6',h:{zh:'複合指定運算子',en:'Compound Assignment Operators'},
p:{zh:'<code>x += 3</code> 就是 <code>x = x + 3</code>，同理還有 <code>-= *= /= %=</code>。<code>x++</code> 是加 1，<code>x--</code> 是減 1。AP 只會考 <code>x++</code> 單獨成一行的用法，不會考 <code>y = x++</code> 這種寫法。',
en:'<code>x += 3</code> means <code>x = x + 3</code>; likewise <code>-= *= /= %=</code>. <code>x++</code> adds 1 and <code>x--</code> subtracts 1. The AP exam only uses <code>x++</code> as a statement on its own, not inside expressions like <code>y = x++</code>.'},
code:{zh:`int x = 10;
x += 5;    // 15
x -= 3;    // 12
x *= 2;    // 24
x /= 5;    // 4（整數除法）
x %= 3;    // 1
x++;       // 2`,en:`int x = 10;
x += 5;    // 15
x -= 3;    // 12
x *= 2;    // 24
x /= 5;    // 4 (integer division)
x %= 3;    // 1
x++;       // 2`}},
{n:'1.7',h:{zh:'API 與函式庫',en:'Application Program Interface (API) and Libraries'},
p:{zh:'<b>函式庫</b>（library）是別人寫好的類別集合；<b>API</b> 說明這些類別有哪些方法、怎麼用。類別定義了物件的<b>屬性</b>（attributes，資料）和<b>行為</b>（behaviors，方法）。<code>java.lang</code> 裡的類別（String、Math、Integer）不用 import，其他像 Scanner、ArrayList 要 import。考試時會附 Java Quick Reference，列出可以用的方法。',
en:'A <b>library</b> is a collection of classes someone else has written; its <b>API</b> documents which methods they provide and how to use them. A class defines the <b>attributes</b> (data) and <b>behaviors</b> (methods) of its objects. Classes in <code>java.lang</code> (String, Math, Integer) need no import; others, such as Scanner and ArrayList, must be imported. The exam provides the Java Quick Reference listing the methods you may use.'},
code:{zh:`import java.util.ArrayList;   // 要 import
import java.util.Scanner;

String s = "hi";              // java.lang，不用 import
int r = Math.abs(-3);`,en:`import java.util.ArrayList;   // must import
import java.util.Scanner;

String s = "hi";              // java.lang, no import needed
int r = Math.abs(-3);`}},
{n:'1.8',h:{zh:'用註解寫文件',en:'Documentation with Comments'},
p:{zh:'註解不會被執行，是寫給人看的。<code>//</code> 單行，<code>/* */</code> 多行，<code>/** */</code> 是 Javadoc。<b>前置條件</b>（precondition）是呼叫方法前保證成立的條件，方法不用自己檢查；<b>後置條件</b>（postcondition）是方法結束後必須成立的結果。FRQ 題目常寫 “Precondition: …”，代表你可以直接假設它成立。',
en:'Comments are ignored by the compiler; they are for people. <code>//</code> is a single-line comment, <code>/* */</code> spans lines, and <code>/** */</code> is Javadoc. A <b>precondition</b> is guaranteed true before a method is called, so the method need not check it; a <b>postcondition</b> must be true when the method finishes. When an FRQ says “Precondition: …” you may simply assume it.'},
code:`/**
 * Returns the average of the values in arr.
 * Precondition: arr.length > 0
 * Postcondition: arr is unchanged
 */
public static double average(int[] arr) { ... }`},
{n:'1.9',h:{zh:'方法簽章',en:'Method Signatures'},
p:{zh:'<b>方法簽章</b>是方法名稱加上參數列表。宣告時的變數叫<b>參數</b>（parameter），呼叫時傳進去的值叫<b>引數</b>（argument）。<code>void</code> 方法不回傳值；非 void 方法要 <code>return</code> 一個對應型別的值。同名但參數不同的方法叫<b>多載</b>（overloading）。Java 是<b>傳值</b>：參數拿到的是引數的複本。',
en:'A <b>method signature</b> is the method’s name plus its parameter list. The variables in the header are <b>parameters</b>; the values passed in a call are <b>arguments</b>. A <code>void</code> method returns nothing; a non-void method must <code>return</code> a value of its return type. Methods with the same name but different parameters are <b>overloaded</b>. Java is <b>pass by value</b>: each parameter gets a copy of its argument.'},
code:{zh:`public static int square(int n)      // 簽章：square(int)
public static double square(double n)// 多載：square(double)
public static void greet(String name)// void：不回傳

int a = square(5);     // 5 是引數，n 是參數`,en:`public static int square(int n)      // signature: square(int)
public static double square(double n)// overload: square(double)
public static void greet(String name)// void: returns nothing

int a = square(5);     // 5 is the argument, n the parameter`},
full:`public class Signatures {
    public static int square(int n) {
        return n * n;
    }

    public static double square(double n) {   // overloaded
        return n * n;
    }

    public static void greet(String name) {
        System.out.println("Hello, " + name);
    }

    public static void main(String[] args) {
        System.out.println(square(5));     // 25   -> square(int)
        System.out.println(square(1.5));   // 2.25 -> square(double)
        greet("Lin");
    }
}`},
{n:'1.10',h:{zh:'呼叫類別方法',en:'Calling Class Methods'},
p:{zh:'<b>類別方法</b>（class method）就是 <code>static</code> 方法，屬於類別本身，用「類別名稱.方法()」呼叫，不需要建立物件。在同一個類別裡可以直接寫方法名稱。回傳值要用變數接住或直接拿來用，不然就丟掉了。',
en:'A <b>class method</b> is a <code>static</code> method. It belongs to the class itself and is called as ClassName.method(), with no object needed. Inside the same class you can call it by name alone. Store or use the return value, or it is simply discarded.'},
code:{zh:`double r = Math.sqrt(16);        // 用類別名稱呼叫
int big = Integer.MAX_VALUE;     // static 常數
int s = square(4);               // 同類別裡直接呼叫
Math.sqrt(16);                   // 合法，但結果被丟掉`,en:`double r = Math.sqrt(16);        // called on the class name
int big = Integer.MAX_VALUE;     // a static constant
int s = square(4);               // same class: just the name
Math.sqrt(16);                   // legal, but the result is lost`}},
{n:'1.11',h:{zh:'Math 類別',en:'Math Class'},
p:{zh:'<code>Math</code> 的方法都是 static。<code>Math.random()</code> 回傳 0.0 以上、1.0 以下的 double。要產生 min 到 max 的整數，公式要背下來。注意 <code>Math.pow</code> 和 <code>Math.sqrt</code> 回傳的是 double。',
en:'All <code>Math</code> methods are static. <code>Math.random()</code> returns a double from 0.0 up to, but not including, 1.0. Memorise the formula for a random integer from min to max. Note that <code>Math.pow</code> and <code>Math.sqrt</code> return doubles.'},
code:{zh:`Math.abs(-4)        // 4
Math.pow(2, 10)     // 1024.0（double）
Math.sqrt(16)       // 4.0
// min 到 max（含）的隨機整數：
int r = (int) (Math.random() * (max - min + 1)) + min;`,en:`Math.abs(-4)        // 4
Math.pow(2, 10)     // 1024.0 (double)
Math.sqrt(16)       // 4.0
// random integer from min to max (inclusive):
int r = (int) (Math.random() * (max - min + 1)) + min;`},
full:`public class MathDemo {
    public static void main(String[] args) {
        System.out.println(Math.abs(-4));       // 4
        System.out.println(Math.pow(2, 10));    // 1024.0
        System.out.println(Math.sqrt(16));      // 4.0

        // Roll a die 5 times: 1 to 6
        for (int i = 0; i < 5; i++) {
            int die = (int) (Math.random() * 6) + 1;
            System.out.print(die + " ");
        }
        System.out.println();

        // Random integer from 10 to 20 inclusive
        int min = 10, max = 20;
        int r = (int) (Math.random() * (max - min + 1)) + min;
        System.out.println(r);
    }
}`},
{n:'1.12',h:{zh:'物件：類別的實例',en:'Objects: Instances of Classes'},
p:{zh:'<b>類別</b>是設計圖，<b>物件</b>是照設計圖做出來的東西，也叫<b>實例</b>（instance）。同一個類別可以建出很多物件，每個物件有自己的屬性值，但行為（方法）都一樣。例如 <code>Dog</code> 類別定義「有名字、會叫」，<code>new Dog("Lucky")</code> 和 <code>new Dog("Mochi")</code> 是兩個不同的物件。',
en:'A <b>class</b> is a blueprint and an <b>object</b> is something built from it, also called an <b>instance</b>. One class can produce many objects; each has its own attribute values but shares the same behaviors (methods). For example, a <code>Dog</code> class says “has a name, can bark”, and <code>new Dog("Lucky")</code> and <code>new Dog("Mochi")</code> are two separate objects.'},
code:{zh:`Dog d1 = new Dog("Lucky");   // 一個實例
Dog d2 = new Dog("Mochi");   // 另一個實例
d1.bark();                   // Lucky: Woof!
d2.bark();                   // Mochi: Woof!`,en:`Dog d1 = new Dog("Lucky");   // one instance
Dog d2 = new Dog("Mochi");   // another instance
d1.bark();                   // Lucky: Woof!
d2.bark();                   // Mochi: Woof!`},
full:`public class Dog {
    private String name;          // attribute

    public Dog(String n) {
        name = n;
    }

    public void bark() {          // behavior
        System.out.println(name + ": Woof!");
    }

    public static void main(String[] args) {
        Dog d1 = new Dog("Lucky");
        Dog d2 = new Dog("Mochi");
        d1.bark();
        d2.bark();
    }
}`},
{n:'1.13',h:{zh:'建立與儲存物件',en:'Object Creation and Storage (Instantiation)'},
p:{zh:'<code>new</code> 會呼叫 <b>constructor</b> 建立物件，並回傳它的參考。一個類別可以有好幾個 constructor（參數不同），呼叫時依引數決定用哪一個。變數存的是參考，不是物件本身；沒有指向任何物件時是 <code>null</code>。總覽頁的追蹤器可以看到這個過程。',
en:'<code>new</code> calls a <b>constructor</b> to create an object and returns a reference to it. A class can have several constructors with different parameters; the arguments decide which one runs. The variable holds the reference, not the object; when it refers to nothing it is <code>null</code>. The tracer on the overview page shows this in action.'},
code:{zh:`Point p = new Point(3, 4);   // 呼叫 Point(int, int)
Point o = new Point();       // 呼叫無參數的 constructor
Point q = null;              // 還沒有物件
String s = new String("hi"); // 也可以直接寫 "hi"`,en:`Point p = new Point(3, 4);   // calls Point(int, int)
Point o = new Point();       // calls the no-argument constructor
Point q = null;              // no object yet
String s = new String("hi"); // or just "hi"`},
full:`public class Point {
    private int x;
    private int y;

    public Point() {            // no-argument constructor
        x = 0;
        y = 0;
    }

    public Point(int a, int b) {
        x = a;
        y = b;
    }

    public String toString() {
        return "(" + x + ", " + y + ")";
    }

    public static void main(String[] args) {
        Point p = new Point(3, 4);
        Point o = new Point();
        Point q = null;
        System.out.println(p);   // (3, 4)
        System.out.println(o);   // (0, 0)
        System.out.println(q);   // null
    }
}`},
{n:'1.14',h:{zh:'呼叫實例方法',en:'Calling Instance Methods'},
p:{zh:'<b>實例方法</b>要透過物件呼叫：「物件.方法()」。它會用到那個物件自己的資料。如果變數是 <code>null</code> 就呼叫方法，會丟出 <b>NullPointerException</b>。有回傳值的方法，回傳值可以存起來、印出來，或直接放進運算式。',
en:'An <b>instance method</b> is called on an object: object.method(). It works with that object’s own data. Calling a method through a variable that is <code>null</code> throws a <b>NullPointerException</b>. A returned value can be stored, printed or used directly in an expression.'},
code:{zh:`Account a = new Account(100);
a.deposit(50);               // void 方法
int b = a.getBalance();      // 回傳值存起來
System.out.println(a.getBalance() * 2);

Account c = null;
c.deposit(5);                // NullPointerException`,en:`Account a = new Account(100);
a.deposit(50);               // a void method
int b = a.getBalance();      // store the returned value
System.out.println(a.getBalance() * 2);

Account c = null;
c.deposit(5);                // NullPointerException`}},
{n:'1.15',h:{zh:'字串操作',en:'String Manipulation'},
p:{zh:'String 的索引從 0 開始。<code>substring(a, b)</code> 取第 a 個到第 b−1 個字元（<b>不包含 b</b>）。String 是不可變的（immutable），<code>toUpperCase()</code> 這類方法會回傳新字串，原本的字串不會變。字串和數字相加由左往右算。比較內容用 <code>equals</code>，比大小用 <code>compareTo</code>。',
en:'String indexes start at 0. <code>substring(a, b)</code> returns characters a through b−1 (<b>b is not included</b>). Strings are immutable: methods such as <code>toUpperCase()</code> return a new string and leave the original alone. Mixing strings and numbers with + is evaluated left to right. Use <code>equals</code> to compare contents and <code>compareTo</code> for ordering.'},
code:{zh:`String s = "computer";
s.length()          // 8
s.substring(3, 6)   // "put"
s.substring(3)      // "puter"
s.indexOf("ut")     // 4，找不到回傳 -1
s.equals("Computer")// false，大小寫有差
s.compareTo("cat")  // 正數，"co" 排在 "ca" 後面
1 + 2 + "A"         // "3A"
"A" + 1 + 2         // "A12"`,en:`String s = "computer";
s.length()          // 8
s.substring(3, 6)   // "put"
s.substring(3)      // "puter"
s.indexOf("ut")     // 4, or -1 if not found
s.equals("Computer")// false, case matters
s.compareTo("cat")  // positive, "co" comes after "ca"
1 + 2 + "A"         // "3A"
"A" + 1 + 2         // "A12"`},
full:`public class StringDemo {
    public static void main(String[] args) {
        String s = "computer";
        System.out.println(s.length());           // 8
        System.out.println(s.substring(3, 6));    // put
        System.out.println(s.substring(3));       // puter
        System.out.println(s.indexOf("ut"));      // 4
        System.out.println(s.indexOf("z"));       // -1
        System.out.println(s.equals("Computer")); // false
        System.out.println(s.compareTo("cat") > 0); // true

        String up = s.toUpperCase();
        System.out.println(s);    // computer (unchanged)
        System.out.println(up);   // COMPUTER

        System.out.println(1 + 2 + "A");   // 3A
        System.out.println("A" + 1 + 2);   // A12
    }
}`}],
trap:{zh:['Python 的 <code>7 / 2</code> 是 3.5，Java 是 3。這是從 Python 轉過來最常錯的地方。','C++ 寫 <code>string</code>（小寫），Java 是 <code>String</code>（大寫 S），因為它是一個類別。','字串和數字相加由左往右算：<code>1 + 2 + "A"</code> 是 <code>"3A"</code>，<code>"A" + 1 + 2</code> 是 <code>"A12"</code>。','比較字串內容一定要用 <code>.equals()</code>，不能用 <code>==</code>（C++ 和 Python 可以，Java 不行）。','<code>Math.pow</code>、<code>Math.sqrt</code> 回傳 double，存進 int 要轉型。'],
en:['In Python <code>7 / 2</code> is 3.5; in Java it is 3. This is the most common slip for students coming from Python.','C++ writes <code>string</code> in lower case; Java uses <code>String</code> with a capital S because it is a class.','Mixing strings and numbers is evaluated left to right: <code>1 + 2 + "A"</code> is <code>"3A"</code>, but <code>"A" + 1 + 2</code> is <code>"A12"</code>.','Always compare string contents with <code>.equals()</code>, never <code>==</code>. That works in C++ and Python, but not in Java.','<code>Math.pow</code> and <code>Math.sqrt</code> return doubles; storing the result in an int needs a cast.']},
qs:[
{q:{zh:'執行後 y 的值是多少？',en:'What is the value of y?'},code:'double y = 7 / 2;',o:['3.5','3.0','3',CE],a:1,why:{zh:'右邊是 int / int，先算出 3，再存進 double 變成 3.0。要得到 3.5 必須寫 7.0 / 2 或 (double) 7 / 2。',en:'The right side is int / int, which gives 3; storing it in a double makes it 3.0. To get 3.5 write 7.0 / 2 or (double) 7 / 2.'}},
{q:{zh:'下面這行會印出什麼？',en:'What does this print?'},code:'System.out.println("computer".substring(3, 6));',o:['"mpu"','"put"','"pute"','"uter"'],a:1,why:{zh:'c=0, o=1, m=2, p=3, u=4, t=5。substring(3, 6) 取 3、4、5，所以是 "put"，不包含第 6 個字元。',en:'c=0, o=1, m=2, p=3, u=4, t=5. substring(3, 6) takes indexes 3, 4 and 5, giving "put"; index 6 is not included.'}},
{q:{zh:'執行後會印出什麼？',en:'What is printed?'},code:`String a = "hi";
a.toUpperCase();
System.out.println(a);`,o:['HI','hi','Hi','null'],a:1,why:{zh:'String 不可變。toUpperCase() 回傳一個新字串，但這裡沒有存起來，所以 a 還是 "hi"。要寫 a = a.toUpperCase(); 才會改到。',en:'Strings are immutable. toUpperCase() returns a new string, but it is never stored, so a is still "hi". You would need a = a.toUpperCase();'}},
{q:{zh:'哪個運算式會產生 1 到 6（含）之間的隨機整數？',en:'Which expression produces a random integer from 1 to 6 inclusive?'},o:['(int) Math.random() * 6 + 1','(int) (Math.random() * 6) + 1','(int) (Math.random() * 7)','(int) (Math.random() * 5) + 1'],a:1,why:{zh:'A 先把 Math.random() 轉成 int，結果永遠是 0，最後得到 1。B 是 0~5 再加 1，正確。C 是 0~6。D 是 1~5。',en:'A casts Math.random() to int first, which is always 0, so the result is always 1. B gives 0 to 5, plus 1: correct. C gives 0 to 6. D gives 1 to 5.'}},
{q:{zh:'執行後會印出什麼？',en:'What is printed?'},code:'System.out.println(1 + 2 + "AP" + 1 + 2);',o:['3AP3','12AP12','3AP12',CE],a:2,why:{zh:'由左往右算：1 + 2 = 3（數字相加），3 + "AP" = "3AP"，之後都是字串串接，得到 "3AP1"、"3AP12"。',en:'Left to right: 1 + 2 = 3 (numeric addition), 3 + "AP" = "3AP", and from then on it is string concatenation: "3AP1", then "3AP12".'}},
{q:{zh:'執行後 n 的值是多少？',en:'What is the value of n?'},code:'int n = (int) 3.99 + 17 % 5;',o:['5','6','4','3'],a:0,why:{zh:'(int) 3.99 直接截掉小數得到 3；17 % 5 = 2；3 + 2 = 5。',en:'(int) 3.99 truncates to 3; 17 % 5 is 2; 3 + 2 = 5.'}},
{q:{zh:'執行後 x 的值是多少？',en:'What is the value of x?'},code:`int x = 10;
x += 4;
x /= 3;
x *= 2;
x--;`,o:['8','7','9','8.33'],a:1,why:{zh:'10 + 4 = 14；14 / 3 = 4（整數除法）；4 * 2 = 8；8 − 1 = 7。',en:'10 + 4 = 14; 14 / 3 = 4 (integer division); 4 * 2 = 8; 8 − 1 = 7.'}},
{q:{zh:'下面哪一個是「邏輯錯誤」？',en:'Which of these is a logic error?'},o:[{zh:'少寫分號',en:'A missing semicolon'},{zh:'除以 0 丟出 ArithmeticException',en:'Dividing by 0 throws an ArithmeticException'},{zh:'算平均寫成 a + b / 2',en:'Computing an average as a + b / 2'},{zh:'把 String 寫成 string',en:'Writing string instead of String'}],a:2,why:{zh:'A 和 D 是語法錯誤，編譯不會過；B 是執行時錯誤；C 能編譯也能執行，但因為運算順序答案錯了，這就是邏輯錯誤。',en:'A and D are syntax errors that stop compilation; B is a run-time error; C compiles and runs but gives the wrong answer because of operator precedence, which makes it a logic error.'}}]};

/* =================== UNIT 2 =================== */
const U2={id:'ap-unit-2',t:'Selection and Iteration',zh:'條件判斷與迴圈',w:'25–35%',
lessons:[
{n:'2.1',h:{zh:'用選擇與重複設計演算法',en:'Algorithms with Selection and Repetition'},
p:{zh:'所有演算法都由三種結構組成：<b>循序</b>（一步接一步）、<b>選擇</b>（依條件決定走哪條路，if）、<b>重複</b>（反覆做到條件不成立，迴圈）。寫程式前先用中文或流程圖把步驟想清楚，比直接打程式碼更不容易出錯。',
en:'Every algorithm is built from three structures: <b>sequencing</b> (one step after another), <b>selection</b> (choosing a path based on a condition: if) and <b>repetition</b> (repeating until a condition fails: loops). Planning the steps in plain language or a flowchart before coding prevents many mistakes.'},
code:{zh:`// 找出 1 到 n 之間所有 3 的倍數的總和
// 1. sum 設為 0                     ← 循序
// 2. 對每個 i = 1..n：               ← 重複
//      如果 i 是 3 的倍數，加到 sum   ← 選擇
// 3. 回傳 sum`,en:`// Sum of all multiples of 3 from 1 to n
// 1. set sum to 0                    <- sequencing
// 2. for each i = 1..n:              <- repetition
//      if i is a multiple of 3, add  <- selection
// 3. return sum`},
full:`public class MultiplesOfThree {
    public static int sumMultiplesOf3(int n) {
        int sum = 0;                    // sequencing
        for (int i = 1; i <= n; i++) {  // repetition
            if (i % 3 == 0) {           // selection
                sum += i;
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        System.out.println(sumMultiplesOf3(10));  // 3 + 6 + 9 = 18
    }
}`},
{n:'2.2',h:{zh:'布林運算式',en:'Boolean Expressions'},
p:{zh:'關係運算子 <code>== != &lt; &gt; &lt;= &gt;=</code> 的結果是 <code>boolean</code>（true 或 false）。用在基本型別時比的是值。用在物件時，<code>==</code> 比的是「是不是同一個物件」，不是內容，所以字串要用 <code>equals</code>。',
en:'The relational operators <code>== != &lt; &gt; &lt;= &gt;=</code> produce a <code>boolean</code> (true or false). With primitives they compare values. With objects, <code>==</code> checks whether two references point to the same object, not whether the contents match, so compare strings with <code>equals</code>.'},
code:{zh:`int a = 5;
boolean b1 = a > 3;        // true
boolean b2 = a % 2 == 0;   // false
String s = "yes";
s.equals("yes")            // 比內容：true
s == "yes"                 // 比參考：不保證，不要用`,en:`int a = 5;
boolean b1 = a > 3;        // true
boolean b2 = a % 2 == 0;   // false
String s = "yes";
s.equals("yes")            // compares contents: true
s == "yes"                 // compares references: unreliable`}},
{n:'2.3',h:{zh:'if 敘述',en:'if Statements'},
p:{zh:'<code>if</code> 的條件成立才執行區塊；<code>if-else</code> 兩條路一定走其中一條。區塊只有一行時大括號可以省略，但建議都加上，避免縮排造成誤會。',
en:'An <code>if</code> runs its block only when the condition is true; an <code>if-else</code> always takes exactly one of the two paths. Braces are optional for a one-line block, but always using them avoids being misled by indentation.'},
code:`if (temp > 30) {
    System.out.println("Hot");
}

if (score >= 60) {
    System.out.println("Pass");
} else {
    System.out.println("Fail");
}`,
full:`public class IfDemo {
    public static String passOrFail(int score) {
        if (score >= 60) {
            return "Pass";
        } else {
            return "Fail";
        }
    }

    public static void main(String[] args) {
        int temp = 33;
        if (temp > 30) {
            System.out.println("Hot");
        }
        System.out.println(passOrFail(75));  // Pass
        System.out.println(passOrFail(42));  // Fail
    }
}`},
{n:'2.4',h:{zh:'巢狀 if 與 else if',en:'Nested if Statements'},
p:{zh:'<code>if / else if / else</code> 由上往下檢查，<b>只會執行第一個成立的區塊</b>。如果寫成好幾個獨立的 <code>if</code>，每個都會檢查。<code>else</code> 永遠跟著最近、還沒配對的 <code>if</code>，考題常故意用縮排騙你。',
en:'<code>if / else if / else</code> is checked top to bottom and <b>only the first true branch runs</b>. Separate <code>if</code> statements, by contrast, are all checked. An <code>else</code> always pairs with the nearest unmatched <code>if</code>, and questions often use misleading indentation.'},
code:{zh:`if (score >= 90)      grade = "A";
else if (score >= 80) grade = "B";   // 只有 < 90 時才檢查
else                  grade = "C";

if (x > 0)
    if (y > 0) System.out.println("both");
else System.out.println("?");   // 這個 else 屬於 if (y > 0)`,en:`if (score >= 90)      grade = "A";
else if (score >= 80) grade = "B";   // only checked when < 90
else                  grade = "C";

if (x > 0)
    if (y > 0) System.out.println("both");
else System.out.println("?");   // this else belongs to if (y > 0)`},
full:`public class Grades {
    public static String grade(int score) {
        if (score >= 90) {
            return "A";
        } else if (score >= 80) {
            return "B";
        } else if (score >= 70) {
            return "C";
        } else {
            return "F";
        }
    }

    public static void main(String[] args) {
        System.out.println(grade(95));  // A
        System.out.println(grade(85));  // B
        System.out.println(grade(50));  // F

        // Separate ifs: every one is checked
        int n = 95, count = 0;
        if (n >= 90) count++;
        if (n >= 80) count++;
        if (n >= 70) count++;
        System.out.println(count);      // 3
    }
}`},
{n:'2.5',h:{zh:'複合布林運算式',en:'Compound Boolean Expressions'},
p:{zh:'<code>&&</code>（且）兩邊都 true 才是 true；<code>||</code>（或）有一邊 true 就是 true；<code>!</code> 反轉。順序是 <code>!</code> 先，再 <code>&&</code>，最後 <code>||</code>。Java 會<b>短路求值</b>：<code>&&</code> 左邊是 false 就不看右邊，<code>||</code> 左邊是 true 就不看右邊，常用來避免除以零或對 null 呼叫方法。',
en:'<code>&&</code> (and) is true only if both sides are; <code>||</code> (or) is true if either is; <code>!</code> negates. Precedence is <code>!</code>, then <code>&&</code>, then <code>||</code>. Java uses <b>short-circuit evaluation</b>: if the left of <code>&&</code> is false, or the left of <code>||</code> is true, the right side is skipped. This is often used to avoid dividing by zero or calling a method on null.'},
code:{zh:`if (age >= 13 && age <= 19)   // 青少年
if (day == 6 || day == 7)      // 週末
if (x != 0 && 10 / x > 2)      // x 是 0 時右邊不會執行
if (s != null && s.length() > 0)`,en:`if (age >= 13 && age <= 19)   // a teenager
if (day == 6 || day == 7)      // weekend
if (x != 0 && 10 / x > 2)      // right side skipped when x is 0
if (s != null && s.length() > 0)`}},
{n:'2.6',h:{zh:'比較布林運算式',en:'Comparing Boolean Expressions'},
p:{zh:'兩個布林運算式如果在所有情況下結果都一樣，就是<b>等價</b>的，可以用真值表檢查。De Morgan 定律一定會考：<code>!(a && b)</code> 等於 <code>!a || !b</code>，<code>!(a || b)</code> 等於 <code>!a && !b</code>。比較物件時，<code>==</code> 看是不是同一個物件（別名），<code>equals</code> 看內容。',
en:'Two Boolean expressions are <b>equivalent</b> if they give the same result in every case; a truth table can check this. De Morgan’s laws are always tested: <code>!(a && b)</code> equals <code>!a || !b</code>, and <code>!(a || b)</code> equals <code>!a && !b</code>. When comparing objects, <code>==</code> tests whether they are the same object (aliases), and <code>equals</code> tests contents.'},
code:{zh:`!(a && b)  等價於  !a || !b
!(a || b)  等價於  !a && !b
!(x > 5)   等價於  x <= 5
!(x > 0 && x < 10)  等價於  x <= 0 || x >= 10

String a = new String("hi"), b = new String("hi");
a == b        // false：不同物件
a.equals(b)   // true：內容相同`,en:`!(a && b)  is equivalent to  !a || !b
!(a || b)  is equivalent to  !a && !b
!(x > 5)   is equivalent to  x <= 5
!(x > 0 && x < 10)  is equivalent to  x <= 0 || x >= 10

String a = new String("hi"), b = new String("hi");
a == b        // false: different objects
a.equals(b)   // true: same contents`}},
{n:'2.7',h:{zh:'while 迴圈',en:'while Loops'},
p:{zh:'<code>while</code> 在條件成立時重複執行。一開始條件就不成立，迴圈一次都不會跑；條件永遠成立就是<b>無窮迴圈</b>。追蹤迴圈最穩的方法是畫<b>追蹤表</b>，每跑一圈記一列。',
en:'A <code>while</code> loop repeats while its condition is true. If the condition is false at the start, the body never runs; if it never becomes false, you have an <b>infinite loop</b>. The most reliable way to trace a loop is a <b>trace table</b> with one row per iteration.'},
code:{zh:`int n = 20, c = 0;
while (n > 1) {
    n /= 2;     // 20 → 10 → 5 → 2 → 1
    c++;
}
// c = 4`,en:`int n = 20, c = 0;
while (n > 1) {
    n /= 2;     // 20 → 10 → 5 → 2 → 1
    c++;
}
// c = 4`},
full:`public class WhileDemo {
    public static void main(String[] args) {
        int n = 20, c = 0;
        while (n > 1) {
            n /= 2;
            c++;
            System.out.println("n = " + n + ", c = " + c);
        }
        // n = 10, c = 1
        // n = 5, c = 2
        // n = 2, c = 3
        // n = 1, c = 4

        int k = 0;
        while (k > 5) {          // false at the start
            System.out.println("never printed");
        }
    }
}`},
{n:'2.8',h:{zh:'for 迴圈',en:'for Loops'},
p:{zh:'<code>for (初始化; 條件; 更新)</code>：初始化只做一次，每圈開始前檢查條件，每圈結束後做更新。知道要跑幾次時用 for 最清楚。任何 for 迴圈都可以改寫成 while。在 for 裡宣告的變數，迴圈外面用不到。',
en:'<code>for (initialisation; condition; update)</code>: the initialisation runs once, the condition is checked before each iteration, and the update runs after each one. A for loop is clearest when you know how many times to repeat. Any for loop can be rewritten as a while loop. A variable declared in the for header cannot be used after the loop.'},
code:{zh:`for (int i = 0; i < 10; i += 3) { ... }  // i = 0, 3, 6, 9：4 次

// 等價的 while
int i = 0;
while (i < 10) {
    ...
    i += 3;
}`,en:`for (int i = 0; i < 10; i += 3) { ... }  // i = 0, 3, 6, 9: 4 times

// the equivalent while loop
int i = 0;
while (i < 10) {
    ...
    i += 3;
}`},
full:`public class ForDemo {
    public static void main(String[] args) {
        for (int i = 0; i < 10; i += 3) {
            System.out.print(i + " ");     // 0 3 6 9
        }
        System.out.println();

        for (int i = 5; i >= 1; i--) {
            System.out.print(i + " ");     // 5 4 3 2 1
        }
        System.out.println();

        int sum = 0;
        for (int i = 1; i <= 100; i++) {
            sum += i;
        }
        System.out.println(sum);           // 5050
    }
}`},
{n:'2.9',h:{zh:'實作選擇與重複的演算法',en:'Implementing Selection and Iteration Algorithms'},
p:{zh:'常考的標準演算法：加總與平均、找最大最小值、計數符合條件的數量、判斷是否「至少一個」或「全部」符合、拆解整數的每個位數（<code>n % 10</code> 取個位、<code>n / 10</code> 去掉個位）。找最大值時，初始值要設成第一個資料，不要隨便設 0。',
en:'Standard algorithms that come up again and again: sum and average, minimum and maximum, counting values that meet a condition, checking whether at least one or all values meet a condition, and taking an integer apart digit by digit (<code>n % 10</code> gives the last digit, <code>n / 10</code> removes it). When finding a maximum, start from the first value rather than 0.'},
code:{zh:`// 數字各位數總和：1234 → 10
int sum = 0;
while (n > 0) {
    sum += n % 10;   // 取個位
    n /= 10;         // 去掉個位
}`,en:`// sum of digits: 1234 -> 10
int sum = 0;
while (n > 0) {
    sum += n % 10;   // last digit
    n /= 10;         // drop it
}`},
full:`public class LoopAlgorithms {
    public static int digitSum(int n) {
        int sum = 0;
        while (n > 0) {
            sum += n % 10;
            n /= 10;
        }
        return sum;
    }

    public static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int d = 2; d * d <= n; d++) {
            if (n % d == 0) return false;   // found a divisor
        }
        return true;
    }

    public static int countDivisors(int n) {
        int count = 0;
        for (int d = 1; d <= n; d++) {
            if (n % d == 0) count++;
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(digitSum(1234));    // 10
        System.out.println(isPrime(29));       // true
        System.out.println(isPrime(21));       // false
        System.out.println(countDivisors(12)); // 6
    }
}`},
{n:'2.10',h:{zh:'實作字串演算法',en:'Implementing String Algorithms'},
p:{zh:'走訪字串通常用 <code>substring(i, i + 1)</code> 一次取一個字元。常考：計算某個字元出現幾次、反轉字串、找子字串出現的次數、判斷回文。迴圈範圍要算準：取長度 k 的子字串時，最後一個起點是 <code>length() - k</code>。',
en:'To traverse a string, take one character at a time with <code>substring(i, i + 1)</code>. Typical tasks: counting a character, reversing a string, counting occurrences of a substring, checking for a palindrome. Get the bounds right: for substrings of length k, the last starting index is <code>length() - k</code>.'},
code:{zh:`String rev = "";
for (int i = s.length() - 1; i >= 0; i--) {
    rev += s.substring(i, i + 1);   // 反轉
}

// 找 "an" 出現幾次：最後起點是 length() - 2
for (int i = 0; i <= s.length() - 2; i++)
    if (s.substring(i, i + 2).equals("an")) count++;`,en:`String rev = "";
for (int i = s.length() - 1; i >= 0; i--) {
    rev += s.substring(i, i + 1);   // reverse
}

// count "an": the last start index is length() - 2
for (int i = 0; i <= s.length() - 2; i++)
    if (s.substring(i, i + 2).equals("an")) count++;`},
full:`public class StringAlgorithms {
    public static String reverse(String s) {
        String rev = "";
        for (int i = s.length() - 1; i >= 0; i--) {
            rev += s.substring(i, i + 1);
        }
        return rev;
    }

    public static int countOf(String s, String target) {
        int count = 0;
        int k = target.length();
        for (int i = 0; i <= s.length() - k; i++) {
            if (s.substring(i, i + k).equals(target)) {
                count++;
            }
        }
        return count;
    }

    public static boolean isPalindrome(String s) {
        return s.equals(reverse(s));
    }

    public static void main(String[] args) {
        System.out.println(reverse("java"));           // avaj
        System.out.println(countOf("banana", "an"));   // 2
        System.out.println(countOf("banana", "a"));    // 3
        System.out.println(isPalindrome("level"));     // true
    }
}`},
{n:'2.11',h:{zh:'巢狀迴圈',en:'Nested Iteration'},
p:{zh:'迴圈裡面還有迴圈：外圈每跑一次，內圈就完整跑一輪。題目很愛問「內圈總共執行幾次」或「印出什麼圖形」。內圈的範圍如果跟外圈變數有關（例如 <code>j = i</code>），次數就會每圈不同。',
en:'A loop inside a loop: for every iteration of the outer loop, the inner loop runs completely. Questions love to ask how many times the inner body runs, or what pattern is printed. If the inner bounds depend on the outer variable (for example <code>j = i</code>), the count changes on each pass.'},
code:{zh:`for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= i; j++)
        System.out.print("*");
    System.out.println();
}
// *
// **
// ***     總共 1 + 2 + 3 = 6 顆`,en:`for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= i; j++)
        System.out.print("*");
    System.out.println();
}
// *
// **
// ***     1 + 2 + 3 = 6 stars in total`},
full:`public class NestedLoops {
    public static void main(String[] args) {
        // Triangle
        for (int i = 1; i <= 4; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print("*");
            }
            System.out.println();
        }

        // Multiplication table 1..3
        for (int r = 1; r <= 3; r++) {
            for (int c = 1; c <= 3; c++) {
                System.out.print(r * c + "\\t");
            }
            System.out.println();
        }

        // Count how many times the inner body runs
        int count = 0;
        for (int i = 0; i < 5; i++) {
            for (int j = i; j < 5; j++) {
                count++;
            }
        }
        System.out.println(count);   // 5 + 4 + 3 + 2 + 1 = 15
    }
}`},
{n:'2.12',h:{zh:'粗略分析執行時間',en:'Informal Run-Time Analysis'},
p:{zh:'比較演算法效率的方法：數某一行<b>被執行了幾次</b>。單層迴圈跑 n 次；兩層各跑 n 次的巢狀迴圈是 n × n 次。同樣的結果，執行次數越少的演算法越有效率。AP 不考 Big-O 符號，但會要你數次數或比較兩段程式。',
en:'One way to compare algorithms is to count <b>how many times a statement executes</b>. A single loop over n items runs n times; two nested loops of n each run n × n times. For the same result, fewer executions means a more efficient algorithm. AP does not test Big-O notation, but it does ask you to count executions or compare two code segments.'},
code:{zh:`for (int i = 0; i < n; i++)           // 執行 n 次
    sum += i;

for (int i = 0; i < n; i++)           // 執行 n * n 次
    for (int j = 0; j < n; j++)
        count++;

for (int i = 1; i < n; i *= 2)        // 約 log2(n) 次
    steps++;`,en:`for (int i = 0; i < n; i++)           // runs n times
    sum += i;

for (int i = 0; i < n; i++)           // runs n * n times
    for (int j = 0; j < n; j++)
        count++;

for (int i = 1; i < n; i *= 2)        // about log2(n) times
    steps++;`}}],
trap:{zh:['Off-by-one：<code>i &lt; s.length()</code> 和 <code>i &lt;= s.length()</code> 差一圈，後者會跑出 StringIndexOutOfBoundsException。','<code>if (x = 5)</code> 在 Java 會編譯錯誤（C++ 會過），因為 Java 的條件一定要是 boolean。','<code>else</code> 跟著最近的 <code>if</code>，考題常故意用縮排誤導你。','找最大值時初始值設 0，遇到全部是負數的資料就會錯。'],
en:['Off-by-one: <code>i &lt; s.length()</code> and <code>i &lt;= s.length()</code> differ by one iteration, and the second throws StringIndexOutOfBoundsException.','<code>if (x = 5)</code> does not compile in Java (it does in C++), because a Java condition must be a boolean.','An <code>else</code> belongs to the nearest <code>if</code>. Questions often use misleading indentation.','Starting a maximum at 0 fails when every value is negative.']},
qs:[
{q:{zh:'這個迴圈的主體會執行幾次？',en:'How many times does the loop body run?'},code:'for (int i = 0; i < 10; i += 3) { ... }',o:['3','4','10',{zh:'無限次',en:'Forever'}],a:1,why:{zh:'i = 0, 3, 6, 9 都小於 10，到 12 才停，所以是 4 次。',en:'i = 0, 3, 6 and 9 are all less than 10; it stops at 12. That is 4 times.'}},
{q:{zh:'x 是 0 時，執行這段會發生什麼？',en:'What happens when x is 0?'},code:`if (x != 0 && 10 / x > 2)
    System.out.println("yes");
else
    System.out.println("no");`,o:[{zh:'印出 yes',en:'Prints yes'},{zh:'印出 no',en:'Prints no'},'ArithmeticException',CE],a:1,why:{zh:'x != 0 是 false，&& 短路，右邊的 10 / x 不會執行，所以不會除以零，直接走 else。',en:'x != 0 is false, so && short-circuits and 10 / x never runs. There is no division by zero and the else branch runs.'}},
{q:{zh:'哪個運算式和 !(a && b) 等價？',en:'Which expression is equivalent to !(a && b)?'},o:['!a && !b','!a || !b','a || b','!a || b'],a:1,why:{zh:'De Morgan 定律：!(a && b) 等於 !a || !b。把 && 換成 ||，每一項都加上 !。',en:'De Morgan’s law: !(a && b) equals !a || !b. Swap && for || and negate each part.'}},
{q:{zh:'會印出幾個 *？',en:'How many * are printed?'},code:`for (int i = 1; i <= 3; i++)
    for (int j = i; j <= 3; j++)
        System.out.print("*");`,o:['9','6','3','4'],a:1,why:{zh:'i = 1 時 j 跑 1~3 共 3 次；i = 2 時 2 次；i = 3 時 1 次。3 + 2 + 1 = 6。',en:'When i = 1, j runs 1 to 3: 3 times. When i = 2: 2 times. When i = 3: once. 3 + 2 + 1 = 6.'}},
{q:{zh:'執行後 c 的值是多少？',en:'What is the value of c afterwards?'},code:`int n = 20, c = 0;
while (n > 1) {
    n /= 2;
    c++;
}`,o:['3','4','5','10'],a:1,why:{zh:'n 依序變成 10, 5, 2, 1（5 / 2 是整數除法，得 2），每次 c 加 1，總共 4 次。n = 1 時條件不成立就停了。',en:'n becomes 10, 5, 2, 1 (5 / 2 is integer division, giving 2), and c goes up each time: 4 in total. The loop stops when n is 1.'}},
{q:{zh:'s 是一個 String。哪個寫法能正確判斷 s 的內容是不是 "yes"？',en:'s is a String. Which correctly checks whether s contains "yes"?'},o:['s == "yes"','s.equals("yes")','s = "yes"','s.compareTo("yes") == true'],a:1,why:{zh:'== 比較的是兩個參考是不是指向同一個物件，不是內容。比較內容用 equals。D 會編譯錯誤，因為 compareTo 回傳的是 int。',en:'== checks whether two references point to the same object, not the contents. Use equals for contents. D does not compile, because compareTo returns an int.'}},
{q:{zh:'n 是正整數。count++ 總共執行幾次？',en:'n is a positive integer. How many times does count++ execute?'},code:`for (int i = 0; i < n; i++)
    for (int j = 0; j < 3; j++)
        count++;`,o:['n','3n','n + 3','n * n'],a:1,why:{zh:'外圈跑 n 次，每次內圈固定跑 3 次，所以是 3n 次。',en:'The outer loop runs n times and the inner loop runs 3 times on each pass: 3n in total.'}},
{q:{zh:'digits(4096) 回傳多少？',en:'What does digits(4096) return?'},code:`public static int digits(int n) {
    int c = 0;
    while (n > 0) {
        if (n % 10 == 0) c++;
        n /= 10;
    }
    return c;
}`,o:['1','2','4','0'],a:0,why:{zh:'依序檢查個位數 6、9、0、4，只有一個是 0，所以回傳 1。這個方法在數「有幾個位數是 0」。',en:'It checks the digits 6, 9, 0 and 4 in turn; only one is 0, so it returns 1. The method counts zero digits.'}}]};

window.AP_UNITS=[U1,U2];
window.AP_CE=CE;
})();
