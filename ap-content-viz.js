/* 逐步執行的補充資料：依課程編號加到各課
   run：專門給逐步執行用的程式（課本的片段不能直接執行時才寫）
   pr：先猜猜看（看逐步執行之前先想）
   ask：改改看（按「改改看」動手改程式） */
(function(){
const X={
'1.10':{run:`public static int square(int n) {
    return n * n;
}

double r = Math.sqrt(16);        // called on the class name
int big = Integer.MAX_VALUE;     // a static constant
int s = square(4);               // same class: just the name
Math.sqrt(16);                   // legal, but the result is lost
System.out.println(r + " " + big + " " + s);`,
  pr:{zh:'<code>square(4)</code> 執行時，Stack 上會多出什麼？回傳之後它還在嗎？',en:'When <code>square(4)</code> runs, what appears on the Stack? Is it still there after it returns?'},
  ask:{zh:'把 <code>Math.sqrt(16);</code> 改成 <code>r = Math.sqrt(25);</code>，看看結果有沒有被存起來。',en:'Change <code>Math.sqrt(16);</code> to <code>r = Math.sqrt(25);</code> and see whether the result is kept this time.'}},
'1.12':{pr:{zh:'程式跑完時，Heap 裡會有幾個 Dog 物件？<code>d1.bark()</code> 和 <code>d2.bark()</code> 跑的是同一段程式碼，為什麼印出來的名字不一樣？',en:'When the program ends, how many Dog objects are on the Heap? <code>d1.bark()</code> and <code>d2.bark()</code> run the same code, so why do they print different names?'},
  ask:{zh:'在 main 最後加一行 <code>Dog d3 = d1;</code>：Heap 裡會多一個物件嗎？看 d3 的箭頭指向誰。',en:'Add <code>Dog d3 = d1;</code> at the end of main. Does a new object appear on the Heap? See where d3’s arrow points.'}},
'1.13':{pr:{zh:'<code>new Point()</code> 建好的物件，x 和 y 會是多少？<code>q</code> 的箭頭會指向哪裡？',en:'What are x and y in the object made by <code>new Point()</code>? Where does <code>q</code>’s arrow point?'},
  ask:{zh:'把 <code>Point q = null;</code> 改成 <code>Point q = p;</code>，再在後面加 <code>q = new Point(7, 7);</code>。每一步看 p 和 q 的箭頭。',en:'Change <code>Point q = null;</code> to <code>Point q = p;</code>, then add <code>q = new Point(7, 7);</code> after it. Watch the arrows of p and q at each step.'}},
'1.14':{run:`public class Account {
    private int balance;

    public Account(int start) {
        balance = start;
    }

    public void deposit(int amt) {   // void: returns nothing
        balance += amt;
    }

    public int getBalance() {        // returns an int
        return balance;
    }

    public static void main(String[] args) {
        Account a = new Account(100);
        a.deposit(50);
        int b = a.getBalance();
        System.out.println(a.getBalance() * 2);

        Account c = null;
        c.deposit(5);                // NullPointerException
    }
}`,
  pr:{zh:'<code>a.deposit(50)</code> 裡面改的 balance 是哪一個物件的？最後一行 <code>c.deposit(5)</code> 會發生什麼事？',en:'Inside <code>a.deposit(50)</code>, whose balance changes? What happens on the last line, <code>c.deposit(5)</code>?'},
  ask:{zh:'把 <code>Account c = null;</code> 改成 <code>Account c = a;</code>，最後 a 的餘額是多少？',en:'Change <code>Account c = null;</code> to <code>Account c = a;</code>. What is a’s balance at the end?'}},
'1.15':{pr:{zh:'<code>s.toUpperCase();</code> 這一行之後，s 變成大寫了嗎？',en:'After the line <code>s.toUpperCase();</code>, is s in capitals?'}},
'2.2':{run:`int a = 5;
boolean b1 = a > 3;
boolean b2 = a % 2 == 0;
String s = "yes";
String t = new String("yes");
System.out.println(b1 + " " + b2);
System.out.println(s.equals(t));   // compares contents
System.out.println(s == t);        // compares references`,
  pr:{zh:'s 和 t 的內容都是 "yes"，<code>s == t</code> 會是 true 嗎？',en:'s and t both hold "yes". Is <code>s == t</code> true?'}},
'2.5':{run:`int age = 15;
int x = 0;
String s = null;
if (age >= 13 && age <= 19) {
    System.out.println("teenager");
}
if (x != 0 && 10 / x > 2) {
    System.out.println("big");
}
if (s != null && s.length() > 0) {
    System.out.println("not empty");
}
System.out.println("no crash");`,
  pr:{zh:'x 是 0，<code>10 / x</code> 會讓程式當掉嗎？',en:'x is 0. Will <code>10 / x</code> crash the program?'},
  ask:{zh:'把 <code>x != 0 && 10 / x > 2</code> 的左右兩邊對調，再執行一次。',en:'Swap the two sides of <code>x != 0 && 10 / x > 2</code> and run it again.'}},
'2.6':{run:`int x = 7;
boolean p = !(x > 0 && x < 10);
boolean q = x <= 0 || x >= 10;
System.out.println(p + " " + q);   // De Morgan: always the same
String a = new String("hi");
String b = new String("hi");
System.out.println(a == b);
System.out.println(a.equals(b));`,
  ask:{zh:'把 x 改成 -3 或 12，p 和 q 還是一樣嗎？',en:'Change x to -3 or 12. Are p and q still the same?'}},
'2.12':{run:`int n = 4;
int count = 0, steps = 0;
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        count++;
    }
}
for (int i = 1; i < n; i *= 2) {
    steps++;
}
System.out.println(count + " " + steps);`,
  ask:{zh:'把 n 改成 8，count 和 steps 各變成多少？哪一個長得比較快？',en:'Change n to 8. What do count and steps become? Which grows faster?'}},
'3.3':{pr:{zh:'<code>s.addPoints(-50)</code> 之後 score 會變嗎？看 addPoints 裡面的 if。',en:'Does score change after <code>s.addPoints(-50)</code>? Look at the if inside addPoints.'},
  ask:{zh:'再建一個 <code>Student t = new Student("Bo");</code> 並呼叫 <code>t.addPoints(5);</code>：Ann 的分數會受影響嗎？',en:'Add <code>Student t = new Student("Bo");</code> and call <code>t.addPoints(5);</code>. Does Ann’s score change?'}},
'3.4':{pr:{zh:'<code>new Clock()</code> 和 <code>new Clock(9, 5)</code> 各自執行的是哪一個建構子？沒有被設定的欄位會是什麼值？',en:'Which constructor do <code>new Clock()</code> and <code>new Clock(9, 5)</code> each run? What value does a field get if nobody sets it?'},
  ask:{zh:'把不帶參數的建構子整個刪掉，再執行：<code>new Clock()</code> 還能用嗎？',en:'Delete the no-argument constructor and run again. Does <code>new Clock()</code> still work?'}},
'3.5':{pr:{zh:'<code>acc.withdraw(500)</code> 會回傳什麼？餘額會變嗎？',en:'What does <code>acc.withdraw(500)</code> return? Does the balance change?'},
  ask:{zh:'在 main 加一行 <code>acc.deposit(-1000);</code>，餘額變成多少？想想 deposit 應該怎麼保護資料。',en:'Add <code>acc.deposit(-1000);</code> to main. What is the balance now? Think about how deposit should protect the data.'}},
'3.6':{pr:{zh:'<code>bump(x, k)</code> 之後，x 是 5 還是 15？k 的餘額是多少？最後那行 <code>acc = new Account(999)</code> 會改到 k 嗎？',en:'After <code>bump(x, k)</code>, is x 5 or 15? What is k’s balance? Does the last line, <code>acc = new Account(999)</code>, affect k?'},
  ask:{zh:'跟著步驟看 bump 的框架：n 是 x 的複本；acc 則和 k 指向同一個物件，直到被改去指向新物件為止。',en:'Follow bump’s frame step by step: n is a copy of x, while acc and k point to the same object until acc is pointed somewhere else.'}},
'3.7':{pr:{zh:'三張 Ticket 的 id 各是多少？count 只有一份，它存在哪裡？（看上面的「類別」卡片）',en:'What is each Ticket’s id? There is only one count; where is it kept? (Look at the class card.)'},
  ask:{zh:'把 count 前面的 <code>static</code> 拿掉再執行，會發生什麼事？',en:'Remove <code>static</code> from count and run again. What happens?'}},
'3.8':{pr:{zh:'show() 裡印出的兩行各是多少？show() 結束之後，它的區域變數 value 還在嗎？',en:'What do the two lines inside show() print? After show() ends, is its local variable value still there?'},
  ask:{zh:'在 sumTo 的 return 之前加一行 <code>System.out.println(i);</code>，看錯誤訊息。',en:'Add <code>System.out.println(i);</code> just before the return in sumTo and read the error.'}},
'3.9':{pr:{zh:'<code>a.beats(b)</code> 執行時，<code>this</code> 指的是誰？<code>other</code> 又是誰？',en:'While <code>a.beats(b)</code> runs, who is <code>this</code>? Who is <code>other</code>?'},
  ask:{zh:'<code>a.joinTeam(t)</code> 把 this 交給 Team：看 Heap，Team 的 ArrayList 裡放的是什麼？',en:'<code>a.joinTeam(t)</code> hands this to the Team. On the Heap, what does the Team’s ArrayList hold?'}},
'4.3':{run:`int[] a = new int[5];
String[] names = new String[3];
int[] b = {3, 1, 4, 1, 5};
System.out.println(b.length);
b[0] = 9;
int[] c = b;        // c and b are the same array
c[1] = 7;
System.out.println(b[1]);
System.out.println(b[5]);   // ArrayIndexOutOfBoundsException`,
  pr:{zh:'<code>c[1] = 7;</code> 之後，<code>b[1]</code> 是多少？',en:'After <code>c[1] = 7;</code>, what is <code>b[1]</code>?'}},
'4.7':{run:`Integer a = 5;              // autoboxing
int b = a + 1;              // unboxing
int n = Integer.parseInt("42");
double d = Double.parseDouble("3.5");
ArrayList<Integer> list = new ArrayList<Integer>();
list.add(n);
list.add(b);
System.out.println(list + " " + d + " " + Integer.MAX_VALUE);`},
'4.9':{pr:{zh:'刪除元素之後，後面的元素都往前移一格。迴圈的 i 還是照樣加 1，會跳過誰？',en:'After a removal, every later element shifts left. The loop still adds 1 to i, so which element gets skipped?'}},
'4.11':{run:`int[][] m = { {1, 2, 3},
              {4, 5, 6} };
System.out.println(m.length + " rows, " + m[0].length + " columns");
System.out.println(m[1][2]);
m[0][1] = 9;
int[][] g = new int[3][4];
g[2][3] = 1;
int[] row = m[1];   // one row is itself an array`,
  pr:{zh:'<code>m.length</code> 和 <code>m[0].length</code> 各是多少？',en:'What are <code>m.length</code> and <code>m[0].length</code>?'},
  ask:{zh:'看最後一步：<code>int[] row = m[1];</code> 之後，m 為什麼不再畫成表格？（提示：二維陣列其實是「陣列的陣列」）',en:'Look at the last step: after <code>int[] row = m[1];</code>, why is m no longer drawn as a table? (Hint: a 2D array is really an array of arrays.)'}},
'4.16':{pr:{zh:'遞迴呼叫時，Stack 上會同時有幾個框架？最深的時候是哪一個先回傳？',en:'During the recursion, how many frames are on the Stack at once? At the deepest point, which one returns first?'}},
'S1':{pr:{zh:'Dog 自己沒有寫 <code>eat()</code>，為什麼 <code>d.eat()</code> 可以執行？name 欄位是哪個類別的？',en:'Dog has no <code>eat()</code> of its own, so why does <code>d.eat()</code> work? Which class does the name field belong to?'},
  ask:{zh:'在 Dog 裡也寫一個 <code>eat()</code>，印出不一樣的字，再執行：這次跑的是哪一個？（這就是下一課的覆寫）',en:'Write an <code>eat()</code> in Dog that prints something different, then run it. Which one runs now? (That is overriding, the next lesson.)'}},
'S2':{pr:{zh:'"Person constructor" 和 "Student constructor" 哪一個先印出來？',en:'Which is printed first, "Person constructor" or "Student constructor"?'},
  ask:{zh:'把 Student 建構子裡的 <code>super(name);</code> 刪掉再執行，看錯誤訊息。',en:'Delete <code>super(name);</code> from Student’s constructor and run it. Read the error.'}},
'S3':{pr:{zh:'<code>toString()</code> 寫在 Shape 裡，裡面呼叫 <code>area()</code>。c 是 Circle，執行的是哪一個 area()？',en:'<code>toString()</code> is in Shape and calls <code>area()</code>. c is a Circle, so which area() runs?'},
  ask:{zh:'把 Circle 的 <code>area()</code> 刪掉再執行，第一行會印出什麼？',en:'Delete Circle’s <code>area()</code> and run it. What does the first line print?'}},
'S4':{pr:{zh:'迴圈裡同一行 <code>a.speak()</code> 跑了三次，會印出三種不同的結果嗎？',en:'The same line <code>a.speak()</code> runs three times in the loop. Will it print three different things?'},
  ask:{zh:'把 <code>// x.fetch();</code> 前面的註解符號拿掉，看編譯器怎麼說。',en:'Remove the comment marks in front of <code>// x.fetch();</code> and see what the compiler says.'}},
'S5':{pr:{zh:'Shape 是 abstract，不能 new。那陣列 shapes 裡放的是什麼物件？',en:'Shape is abstract and cannot be created with new. So what objects are in the shapes array?'},
  ask:{zh:'把 <code>// Shape x = new Shape("?");</code> 的註解符號拿掉再執行。',en:'Remove the comment marks from <code>// Shape x = new Shape("?");</code> and run it.'}},
'S6':{pr:{zh:'bills 的型別是 <code>ArrayList&lt;Payable&gt;</code>，<code>p.pay()</code> 執行的是誰的 pay()？',en:'bills is an <code>ArrayList&lt;Payable&gt;</code>. Whose pay() does <code>p.pay()</code> run?'},
  ask:{zh:'<code>Collections.sort</code> 怎麼知道誰排前面？跟著步驟看 compareTo 被呼叫了幾次。',en:'How does <code>Collections.sort</code> know which comes first? Follow the steps and count the calls to compareTo.'}},
'S7':{pr:{zh:'<code>a == b</code> 和 <code>a.equals(b)</code> 的結果一樣嗎？',en:'Do <code>a == b</code> and <code>a.equals(b)</code> give the same result?'},
  ask:{zh:'把 Point 的 <code>equals</code> 方法整個刪掉再執行，第二行和最後一行會變成什麼？',en:'Delete Point’s <code>equals</code> method and run it. What do the second and last lines print now?'}},
'S8':{pr:{zh:'<code>team = null;</code> 之後，Team 物件會被回收。Ann 和 Bo 的 Player 物件呢？',en:'After <code>team = null;</code>, the Team object is reclaimed. What about the Player objects for Ann and Bo?'},
  ask:{zh:'看 Car 和 Engine：Engine 是在哪裡被 new 出來的？main 有辦法直接拿到它嗎？',en:'Look at Car and Engine: where is the Engine created with new? Can main reach it directly?'}}
};
for(const u of window.AP_UNITS)for(const l of u.lessons){const x=X[l.n];if(x)Object.assign(l,x)}
for(const n of['3.1','3.2','4.1','1.8'])for(const u of window.AP_UNITS)for(const l of u.lessons)if(l.n===n)l.run=false;
})();
