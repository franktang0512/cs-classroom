/* 首頁程式追蹤器的範例：用 java-interp.js 執行，tips 依「行號」或「行號#第幾次停在這行」加上額外說明 */
window.AP_HOME_TRACER=[
{name:{zh:'參考與別名（aliasing）',en:'References and aliasing'},
src:`class Account {
    private int balance;
    public Account(int start) {
        balance = start;
    }
    public void deposit(int amt) {
        balance += amt;
    }
    public int getBalance() {
        return balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account(100);
        Account b = a;
        b.deposit(50);
        Account c = new Account(150);
        System.out.println(a.getBalance());
        System.out.println(a == c);
        System.out.println(a == b);
    }
}`,
tips:{
'15':{zh:'上面的 <code>Account</code> 是類別（設計圖），「類別（設計圖）」卡片列出它的欄位和方法。程式從第 15 行的 main 開始。按「下一步」。',en:'<code>Account</code> above is a class (a blueprint); the Classes (blueprints) card lists its fields and methods. The program starts in main at line 15. Press Next.'},
'16#1':{zh:'<code>new</code> 在 Heap 建出一個物件。注意變數 <code>a</code> 裡存的不是物件本身，而是指向物件的「參考」（箭頭）。',en:'<code>new</code> creates an object on the Heap. The variable <code>a</code> does not hold the object itself; it holds a <b>reference</b> to it (the arrow).'},
'17':{zh:'這行沒有 <code>new</code>，所以沒有新物件。<code>b</code> 拿到的是同一個參考，兩個箭頭指向同一個物件，這叫 <b>aliasing</b>。',en:'No <code>new</code> here, so no new object. <code>b</code> gets a copy of the same reference: two arrows, one object. This is called <b>aliasing</b>.'},
'7':{zh:'透過 <code>b</code> 呼叫，改到的是物件本身。因為 <code>a</code> 也指向它，從 <code>a</code> 看也會是 150。',en:'The call went through <code>b</code>, but it changes the object itself. Since <code>a</code> points to the same object, <code>a</code> will see 150 too.'},
'20':{zh:'印出 150，不是 100。這是選擇題最愛考的陷阱。',en:'Prints 150, not 100. This is a favourite multiple-choice trap.'},
'21':{zh:'<code>a</code> 和 <code>c</code> 的 balance 都是 150，內容一樣，結果卻是 <b>false</b>。物件用 <code>==</code> 比的是「是不是同一個物件」，不是內容；兩次 <code>new</code> 就是兩個不同的物件。',en:'<code>a</code> and <code>c</code> both have a balance of 150, yet the result is <b>false</b>. On objects, <code>==</code> asks whether two references point to the same object, not whether the contents match; two <code>new</code>s make two different objects.'},
'22':{zh:'<code>a</code> 和 <code>b</code> 指向同一個物件，所以是 <b>true</b>。',en:'<code>a</code> and <code>b</code> point to the same object, so this is <b>true</b>.'}}},

{name:{zh:'傳值呼叫（pass by value）',en:'Pass by value'},
src:`class Account {
    private int balance;
    public Account(int start) {
        balance = start;
    }
    public void deposit(int amt) {
        balance += amt;
    }
    public int getBalance() {
        return balance;
    }
}

public class Main {
    public static void bump(int n, Account acc) {
        n = n + 10;
        acc.deposit(10);
    }

    public static void main(String[] args) {
        int x = 5;
        Account k = new Account(0);
        bump(x, k);
        System.out.println(x);
        System.out.println(k.getBalance());
    }
}`,
tips:{
'20':{zh:'Java 永遠是「傳值」（pass by value）。但物件變數的「值」是參考，這一點常常讓人搞混。按「下一步」看看。',en:'Java always passes by value. But the value of an object variable is a reference, which is where people get confused. Press Next.'},
'21':{zh:'<code>int</code> 是基本型別（primitive），變數裡直接存數字 5，沒有箭頭。',en:'<code>int</code> is a primitive type, so the variable holds 5 directly. No arrow.'},
'15':{zh:'呼叫 <code>bump</code> 會開一個新的框架。<code>n</code> 拿到 5 的<b>複本</b>，<code>acc</code> 拿到參考的<b>複本</b>，所以也指向同一個物件。Java 永遠是「傳值」，只是物件變數的值是參考。',en:'Calling <code>bump</code> opens a new frame. <code>n</code> gets a <b>copy</b> of 5, and <code>acc</code> gets a <b>copy</b> of the reference, so it points to the same object. Java always passes by value; the value of an object variable is a reference.'},
'16':{zh:'<code>n</code> 變成 15，但這只是複本，main 裡的 <code>x</code> 還是 5。',en:'<code>n</code> becomes 15, but it is only a copy; <code>x</code> in main is still 5.'},
'7':{zh:'<code>acc</code> 和 <code>k</code> 指向同一個物件，所以透過 <code>acc</code> 改物件，main 也看得到。',en:'<code>acc</code> and <code>k</code> point to the same object, so a change made through <code>acc</code> is visible from main.'},
'24':{zh:'印出 5。方法裡改不到呼叫端的基本型別變數。',en:'Prints 5. A method cannot change the caller’s primitive variable.'},
'25':{zh:'印出 10。方法可以改到傳進來的「物件內容」。',en:'Prints 10. A method can change the contents of an object passed to it.'}}},

{name:{zh:'多型：執行哪個版本？',en:'Polymorphism: which version runs?'},
src:`class Animal {
    public void speak() {
        System.out.println("...");
    }
}
class Dog extends Animal {
    public void speak() {
        System.out.println("Woof!");
    }
    public void fetch() {
        System.out.println("fetching");
    }
}
class Cat extends Animal {
    public void speak() {
        System.out.println("Meow!");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        Animal b = new Cat();
        a.speak();
        b.speak();
        a = b;
        a.speak();
        // a.fetch();
    }
}`,
tips:{
'21':{zh:'<code>Dog</code> 和 <code>Cat</code> 都覆寫（override）了 <code>Animal</code> 的 <code>speak()</code>。注意 main 裡變數的<b>宣告型別</b>都是 Animal。按「下一步」開始。',en:'<code>Dog</code> and <code>Cat</code> both override <code>speak()</code> from <code>Animal</code>. Note that every variable in main is <b>declared</b> as Animal. Press Next to start.'},
'22#1':{zh:'左邊的<b>宣告型別</b>是 Animal，右邊建立的物件實際上是 <b>Dog</b>。父類別的變數可以指向子類別的物件，因為 Dog <i>is an</i> Animal。',en:'The <b>declared type</b> on the left is Animal; the object actually created is a <b>Dog</b>. A superclass variable can refer to a subclass object, because a Dog <i>is an</i> Animal.'},
'7':{zh:'<b>編譯時看左邊</b>：Animal 有 <code>speak()</code>，所以可以編譯。<b>執行時看物件</b>：要跑哪個版本，看 <code>a</code> 實際指向什麼。',en:'<b>Compile time checks the left side</b>: Animal has <code>speak()</code>, so this compiles. <b>Run time checks the object</b>: which version runs depends on what <code>a</code> actually refers to.'},
'8':{zh:'<code>a</code> 指向 Dog，所以跑的是 <b>Dog 覆寫的 speak()</b>，不是 Animal 的 "..."。',en:'<code>a</code> refers to a Dog, so <b>Dog’s overriding speak()</b> runs, not Animal’s "...".'},
'26':{zh:'<code>a = b</code> 只是複製參考：現在兩個變數都指向 Cat。Dog 物件沒有人指向了，會被 Java 自動回收。<br>下一行又是 <code>a.speak()</code>，和第 24 行一模一樣。這次會印出什麼？',en:'<code>a = b</code> only copies the reference: both variables now refer to the Cat. Nothing refers to the Dog any more, so Java reclaims it automatically.<br>The next line is <code>a.speak()</code> again, exactly the same code as line 24. What will it print this time?'},
'16#2':{zh:'印出 <b>Meow!</b>。同一行程式碼，因為 <code>a</code> 現在指向 Cat，執行的版本就變了。這就是<b>多型</b>。<br>最後一行為什麼要註解掉？按「改改看」把 <code>//</code> 拿掉試試：編譯器只看宣告型別 Animal，而 Animal 沒有 <code>fetch()</code>。',en:'It prints <b>Meow!</b>. Same line of code, but <code>a</code> now refers to a Cat, so a different version runs. That is <b>polymorphism</b>.<br>Why is the last line commented out? Press Edit and remove the <code>//</code>: the compiler only sees the declared type Animal, which has no <code>fetch()</code>.'}}}
];
