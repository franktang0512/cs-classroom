/* 直譯器測試：每一題是 [名稱, 程式, 預期輸出（或 {cerr:true} / {ex:'ExceptionName'}）]
   預期輸出是照 Java 規則手算的。用 tests/run.html 執行。 */
window.JTESTS=[
['Scanner stdin',`Scanner sc = new Scanner(System.in);
int a = sc.nextInt();
String rest = sc.nextLine();
String name = sc.nextLine();
System.out.println(a + "[" + rest + "]" + name);`,'5[]Mei\n',{input:'5\nMei\n'}],
['Scanner file',`import java.io.*;
import java.util.Scanner;
public class R {
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(new File("d.txt"));
        int s = 0;
        while (sc.hasNext()) s += sc.nextInt();
        sc.close();
        System.out.println(s);
    }
}`,'10\n',{files:{'d.txt':'1 2\n3 4\n'}}],
['java.util prefix and sort',`java.util.ArrayList<String> w = new java.util.ArrayList<String>();
w.add("b"); w.add("a"); w.add("c");
Collections.sort(w);
System.out.println(w);
int[] arr = {3, 1};
System.out.println(java.util.Arrays.toString(arr));
ArrayList<Integer> n = new ArrayList<Integer>();
n.add(4); n.add(4);
System.out.println(n.get(0).equals(n.get(1)));`,'[a, b, c]\n[3, 1]\ntrue\n'],
['int and double',`int a = 7;
int b = 2;
double c = a / b;
System.out.println(a / b);
System.out.println(c);
System.out.println(a / 2.0);
System.out.println(a % b);
System.out.println(-7 / 2);
System.out.println(-7 % 2);
System.out.println((int) 3.99);
System.out.println((double) a / b);
System.out.println(1.0 / 3);
System.out.println(0.1 + 0.2);
System.out.println(1e7);
System.out.println(100.0);`,
'3\n3.0\n3.5\n1\n-3\n-1\n3\n3.5\n0.3333333333333333\n0.30000000000000004\n1.0E7\n100.0\n'],
['overflow',`int x = Integer.MAX_VALUE;
x = x + 1;
System.out.println(x);
System.out.println(Integer.MIN_VALUE - 1);`,'-2147483648\n2147483647\n'],
['string concat',`int a = 1, b = 2;
System.out.println("sum " + a + b);
System.out.println("sum " + (a + b));
System.out.println(a + b + " sum");
System.out.println('a' + 1);
System.out.println("" + 'a' + 1);
String s = null;
System.out.println("s is " + s);`,'sum 12\nsum 3\n3 sum\n98\na1\ns is null\n'],
['string methods',`String s = "computer";
System.out.println(s.length());
System.out.println(s.substring(3));
System.out.println(s.substring(0, 3));
System.out.println(s.indexOf("put"));
System.out.println(s.indexOf("z"));
System.out.println(s.charAt(1));
System.out.println("apple".compareTo("banana"));
System.out.println("b".compareTo("a"));
System.out.println("ab".compareTo("abc"));
System.out.println(s.equals("computer"));
s.toUpperCase();
System.out.println(s);
s = s.toUpperCase();
System.out.println(s);`,'8\nputer\ncom\n3\n-1\no\n-1\n1\n-1\ntrue\ncomputer\nCOMPUTER\n'],
['string identity',`String a = "hi";
String b = "hi";
String c = new String("hi");
System.out.println(a == b);
System.out.println(a == c);
System.out.println(a.equals(c));`,'true\nfalse\ntrue\n'],
['loops',`int sum = 0;
for (int i = 1; i <= 5; i++) {
    sum += i;
}
System.out.println(sum);
int n = 10;
int count = 0;
while (n > 1) {
    n /= 2;
    count++;
}
System.out.println(count);
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < i; j++) {
        System.out.print("*");
    }
    System.out.println();
}`,'15\n3\n\n*\n**\n'],
['break continue',`for (int i = 0; i < 10; i++) {
    if (i % 2 == 0) continue;
    if (i > 6) break;
    System.out.print(i + " ");
}
System.out.println();`,'1 3 5 \n'],
['short circuit',`int x = 0;
if (x != 0 && 10 / x > 1) {
    System.out.println("big");
} else {
    System.out.println("safe");
}
boolean b = x == 0 || 10 / x > 1;
System.out.println(b);`,'safe\ntrue\n'],
['arrays',`int[] a = {3, 1, 4, 1, 5};
int max = a[0];
for (int v : a) {
    if (v > max) max = v;
}
System.out.println(max);
int[] b = a;
b[0] = 99;
System.out.println(a[0]);
int[] c = new int[3];
System.out.println(c[2] + " " + c.length);
String[] s = new String[2];
System.out.println(s[0]);
double[] d = new double[2];
System.out.println(d[1]);`,'5\n99\n0 3\nnull\n0.0\n'],
['for-each copy',`int[] a = {1, 2, 3};
for (int v : a) {
    v = v * 10;
}
System.out.println(a[0] + a[1] + a[2]);`,'6\n'],
['2D arrays',`int[][] g = new int[2][3];
g[1][2] = 5;
int[][] h = {{1, 2}, {3, 4}, {5, 6}};
System.out.println(h.length + " " + h[0].length);
int total = 0;
for (int[] row : h) {
    for (int v : row) total += v;
}
System.out.println(total);
System.out.println(g[1][2] + g[0][0]);
for (int c = 0; c < h[0].length; c++) {
    for (int r = 0; r < h.length; r++) {
        System.out.print(h[r][c]);
    }
}
System.out.println();`,'3 2\n21\n5\n135246\n'],
['ArrayList',`ArrayList<Integer> list = new ArrayList<Integer>();
list.add(10);
list.add(20);
list.add(30);
list.add(1, 15);
System.out.println(list);
list.remove(0);
System.out.println(list);
System.out.println(list.get(1) + " " + list.size());
list.set(0, 7);
System.out.println(list);
ArrayList<String> words = new ArrayList<>();
words.add("a");
words.add("b");
System.out.println(words.contains("b") + " " + words.indexOf("c"));`,'[10, 15, 20, 30]\n[15, 20, 30]\n20 3\n[7, 20, 30]\ntrue -1\n'],
['ArrayList remove skip bug',`ArrayList<Integer> list = new ArrayList<Integer>();
list.add(2); list.add(4); list.add(5); list.add(6);
for (int i = 0; i < list.size(); i++) {
    if (list.get(i) % 2 == 0) {
        list.remove(i);
    }
}
System.out.println(list);`,'[4, 5]\n'],
['methods and recursion',`public class Main {
    public static int fact(int n) {
        if (n <= 1) {
            return 1;
        }
        return n * fact(n - 1);
    }
    public static void swap(int a, int b) {
        int t = a;
        a = b;
        b = t;
    }
    public static void main(String[] args) {
        System.out.println(fact(5));
        int x = 1, y = 2;
        swap(x, y);
        System.out.println(x + " " + y);
    }
}`,'120\n1 2\n'],
['snippet with method',`public static int square(int x) {
    return x * x;
}
int r = square(4) + square(3);
System.out.println(r);`,'25\n'],
['class basics',`public class Dog {
    private String name;
    private int age;
    private static int count = 0;

    public Dog(String n, int a) {
        name = n;
        age = a;
        count++;
    }

    public Dog(String n) {
        this(n, 1);
    }

    public String getName() { return name; }
    public void birthday() { age++; }
    public int getAge() { return age; }
    public static int getCount() { return count; }
    public String toString() { return name + " (" + age + ")"; }

    public static void main(String[] args) {
        Dog d1 = new Dog("Lucky", 3);
        Dog d2 = new Dog("Mochi");
        d2.birthday();
        System.out.println(d1.getName() + " " + d2.getAge());
        System.out.println(Dog.getCount());
        System.out.println(d1);
        Dog d3 = d1;
        d3.birthday();
        System.out.println(d1.getAge());
        System.out.println(d1 == d3);
        System.out.println("Dog: " + d2);
    }
}`,'Lucky 2\n2\nLucky (3)\n4\ntrue\nDog: Mochi (2)\n'],
['this and shadowing',`public class Point {
    private int x;
    private int y;
    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }
    public Point() {
        x = 0;
    }
    public int getX() { return x; }
    public void move(int dx) {
        int x = dx;
        this.x += x;
    }
    public static void main(String[] args) {
        Point p = new Point(3, 4);
        p.move(2);
        System.out.println(p.getX());
        Point q = new Point();
        System.out.println(q.getX());
    }
}`,'5\n0\n'],
['two classes',`public class Main {
    public static void main(String[] args) {
        Account a = new Account(100);
        Account b = a;
        b.deposit(50);
        System.out.println(a.getBalance());
        change(a);
        System.out.println(a.getBalance());
        reassign(a);
        System.out.println(a.getBalance());
    }
    public static void change(Account acc) {
        acc.deposit(1);
    }
    public static void reassign(Account acc) {
        acc = new Account(0);
    }
}
class Account {
    private int balance;
    public Account(int start) { balance = start; }
    public void deposit(int amt) { balance += amt; }
    public int getBalance() { return balance; }
}`,'150\n151\n151\n'],
['inheritance and polymorphism',`public class Main {
    public static void main(String[] args) {
        Animal a = new Dog("Rex");
        Animal b = new Cat("Tom");
        a.speak();
        b.speak();
        System.out.println(a.getName());
        Dog d = (Dog) a;
        d.fetch();
        System.out.println(a instanceof Dog);
        System.out.println(b instanceof Dog);
        System.out.println(a);
    }
}
class Animal {
    private String name;
    public Animal(String name) { this.name = name; }
    public String getName() { return name; }
    public void speak() { System.out.println("..."); }
    public String toString() { return "Animal " + name; }
}
class Dog extends Animal {
    public Dog(String name) { super(name); }
    public void speak() { System.out.println(getName() + ": Woof"); }
    public void fetch() { System.out.println("fetching"); }
}
class Cat extends Animal {
    public Cat(String name) { super(name); }
    public void speak() {
        super.speak();
        System.out.println("Meow");
    }
}`,'Rex: Woof\n...\nMeow\nRex\nfetching\ntrue\nfalse\nAnimal Rex\n'],
['abstract and interface',`public class Main {
    public static void main(String[] args) {
        Shape[] shapes = {new Circle(1), new Rect(2, 3)};
        double total = 0;
        for (Shape s : shapes) {
            total += s.area();
        }
        System.out.println((int) total);
        Speaker sp = new Robot();
        System.out.println(sp.say());
    }
}
abstract class Shape {
    public abstract double area();
}
class Circle extends Shape {
    private double r;
    public Circle(double r) { this.r = r; }
    public double area() { return Math.PI * r * r; }
}
class Rect extends Shape {
    private double w, h;
    public Rect(double w, double h) { this.w = w; this.h = h; }
    public double area() { return w * h; }
}
interface Speaker {
    String say();
}
class Robot implements Speaker {
    public String say() { return "beep"; }
}`,'9\nbeep\n'],
['equals override',`public class P {
    private int x;
    public P(int x) { this.x = x; }
    public boolean equals(Object o) {
        P other = (P) o;
        return x == other.x;
    }
    public static void main(String[] args) {
        P a = new P(1);
        P b = new P(1);
        System.out.println(a == b);
        System.out.println(a.equals(b));
    }
}`,'false\ntrue\n'],
['super chain order',`public class Main {
    public static void main(String[] args) {
        new C();
    }
}
class A {
    public A() { System.out.println("A"); }
}
class B extends A {
    public B() { System.out.println("B"); }
}
class C extends B {
    public C() {
        super();
        System.out.println("C");
    }
}`,'A\nB\nC\n'],
['Math',`System.out.println(Math.abs(-5));
System.out.println(Math.pow(2, 10));
System.out.println(Math.sqrt(16));
System.out.println(Math.max(3, 7));
System.out.println(Math.min(2.5, 1));
System.out.println((int) (Math.random() * 6) >= 0);`,'5\n1024.0\n4.0\n7\n1.0\ntrue\n'],
['wrapper',`Integer a = 5;
int b = a + 1;
System.out.println(b);
System.out.println(Integer.parseInt("42") + 1);`,'6\n43\n'],
['index out of bounds',`int[] a = new int[3];
a[3] = 1;`,{ex:'ArrayIndexOutOfBoundsException'}],
['null pointer',`String s = null;
System.out.println(s.length());`,{ex:'NullPointerException'}],
['divide by zero',`int x = 5 / 0;`,{ex:'ArithmeticException'}],
['substring bounds',`String s = "abc";
System.out.println(s.substring(2, 5));`,{ex:'StringIndexOutOfBoundsException'}],
['concurrent modification',`ArrayList<String> list = new ArrayList<String>();
list.add("a");
list.add("b");
for (String s : list) {
    list.remove(s);
}`,{ex:'ConcurrentModificationException'}],
['class cast',`public class Main {
    public static void main(String[] args) {
        Object o = new A();
        B b = (B) o;
    }
}
class A {}
class B extends A {}`,{ex:'ClassCastException'}],
['stack overflow',`public static int f(int n) {
    return f(n + 1);
}
f(1);`,{ex:'StackOverflowError'}],
['err missing semicolon',`int x = 5
System.out.println(x);`,{cerr:1}],
['err double to int',`int x = 3.5;`,{cerr:1}],
['err private access',`public class Main {
    public static void main(String[] args) {
        Box b = new Box();
        b.size = 5;
    }
}
class Box {
    private int size;
}`,{cerr:1}],
['err static context',`public class Main {
    private int x;
    public static void main(String[] args) {
        x = 5;
    }
}`,{cerr:1}],
['err method not in declared type',`public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.fetch();
    }
}
class Animal {}
class Dog extends Animal {
    public void fetch() {}
}`,{cerr:1}],
['err abstract new',`public class Main {
    public static void main(String[] args) {
        Shape s = new Shape();
    }
}
abstract class Shape {}`,{cerr:1}],
['err downcast needed',`public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        Dog d = a;
    }
}
class Animal {}
class Dog extends Animal {}`,{cerr:1}],
['err undeclared',`System.out.println(y);`,{cerr:1}],
['err scope',`for (int i = 0; i < 3; i++) {
}
System.out.println(i);`,{cerr:1}],
['err string length',`String s = "abc";
int n = s.length;`,{cerr:1}],
['err no super ctor',`public class Main {
    public static void main(String[] args) {
        new B();
    }
}
class A {
    public A(int x) {}
}
class B extends A {
    public B() {}
}`,{cerr:1}],
['err unimplemented abstract',`public class Main {
    public static void main(String[] args) {}
}
interface I { void go(); }
class K implements I {}`,{cerr:1}],
['split and parse',`String line = "3,4,5";
String[] parts = line.split(",");
int sum = 0;
for (String p : parts) {
    sum += Integer.parseInt(p);
}
System.out.println(sum + " " + parts.length);`,'12 3\n'],
['ternary and compound',`int x = 7;
String s = x > 5 ? "big" : "small";
System.out.println(s);
x *= 2;
x -= 4;
x %= 4;
System.out.println(x);
double d = 5;
d /= 2;
System.out.println(d);
int k = 10;
k += 2.7;
System.out.println(k);`,'big\n2\n2.5\n12\n'],
['char arithmetic',`char c = 'a';
c++;
System.out.println(c);
System.out.println((char) (c + 1));
System.out.println((int) 'A');`,'b\nc\n65\n'],
['selection sort',`int[] a = {5, 2, 9, 1};
for (int i = 0; i < a.length - 1; i++) {
    int min = i;
    for (int j = i + 1; j < a.length; j++) {
        if (a[j] < a[min]) min = j;
    }
    int t = a[i];
    a[i] = a[min];
    a[min] = t;
}
for (int v : a) System.out.print(v + " ");
System.out.println();`,'1 2 5 9 \n'],
['binary search recursive',`public static int find(int[] a, int t, int lo, int hi) {
    if (lo > hi) return -1;
    int mid = (lo + hi) / 2;
    if (a[mid] == t) return mid;
    if (a[mid] < t) return find(a, t, mid + 1, hi);
    return find(a, t, lo, mid - 1);
}
int[] arr = {1, 3, 5, 7, 9, 11};
System.out.println(find(arr, 9, 0, arr.length - 1));
System.out.println(find(arr, 4, 0, arr.length - 1));`,'4\n-1\n'],
['static vs instance counter',`public class Counter {
    private static int total = 0;
    private int mine = 0;
    public void hit() { total++; mine++; }
    public static void main(String[] args) {
        Counter a = new Counter();
        Counter b = new Counter();
        a.hit(); a.hit(); b.hit();
        System.out.println(total + " " + a.mine + " " + b.mine);
    }
}`,'3 2 1\n'],
['object array and null',`public class Main {
    public static void main(String[] args) {
        Pet[] pets = new Pet[3];
        pets[0] = new Pet("A");
        pets[2] = new Pet("C");
        int n = 0;
        for (Pet p : pets) {
            if (p != null) n++;
        }
        System.out.println(n);
        System.out.println(pets[1]);
    }
}
class Pet {
    private String name;
    public Pet(String n) { name = n; }
}`,'2\nnull\n'],
['default toString hash',`public class Main {
    public static void main(String[] args) {
        Thing t = new Thing();
        String s = "" + t;
        System.out.println(s.startsWith("Thing@"));
    }
}
class Thing {}`,'true\n'],
['field initializer and default ctor',`public class Main {
    public static void main(String[] args) {
        Bag b = new Bag();
        b.add(3);
        System.out.println(b.total());
    }
}
class Bag {
    private int sum = 10;
    private ArrayList<Integer> items = new ArrayList<Integer>();
    public void add(int x) { items.add(x); sum += x; }
    public int total() { return sum + items.size(); }
}`,'14\n'],
['do while',`int i = 5;
do {
    System.out.print(i);
    i++;
} while (i < 3);
System.out.println();`,'5\n'],
['interface default and polymorphic array',`public class Main {
    public static void main(String[] args) {
        ArrayList<Shape> list = new ArrayList<Shape>();
        list.add(new Sq(2));
        list.add(new Sq(3));
        int t = 0;
        for (Shape s : list) t += s.area();
        System.out.println(t);
    }
}
interface Shape { int area(); }
class Sq implements Shape {
    private int s;
    public Sq(int s) { this.s = s; }
    public int area() { return s * s; }
}`,'13\n']
];
