/* Unit 3–4 每一課的補充：pts 重點整理（可含 HTML）、chk 隨堂小測（q / why 是純文字） */
(function(){
const CE={zh:'編譯錯誤',en:'Compile-time error'};
const M={
'3.1':{pts:{zh:['抽象化讓你只需要知道「做什麼」，不用知道「怎麼做」。例如呼叫 <code>Math.sqrt</code> 不用知道開根號的演算法。','設計類別時，題目裡的<b>名詞</b>通常變成類別或屬性，<b>動詞</b>通常變成方法。','屬性要選對型別：數量用 int，金額或平均可能用 double，名稱用 String，是或否用 boolean。','好的設計：每個方法只做一件事，名稱清楚說明它做什麼，例如 <code>getAverage()</code>、<code>addScore(int s)</code>。'],
en:['Abstraction means knowing what something does without knowing how. Calling <code>Math.sqrt</code> does not require knowing the square-root algorithm.','When designing a class, the <b>nouns</b> in the problem usually become classes or attributes, and the <b>verbs</b> become methods.','Choose attribute types carefully: int for counts, double for money or averages, String for names, boolean for yes/no.','Good design: each method does one thing, and its name says what, e.g. <code>getAverage()</code> or <code>addScore(int s)</code>.']},
chk:{q:{zh:'設計 Book 類別（記錄書名、作者、頁數，可以借出和歸還）。下列哪一個最適合當 instance variable？',en:'You design a Book class (title, author, pages; it can be borrowed and returned). Which is best as an instance variable?'},o:['borrow','isBorrowed','returnBook','printInfo'],a:1,
why:{zh:'isBorrowed 是物件需要記住的狀態（boolean）；其他三個是行為，應該寫成方法。',en:'isBorrowed is state the object must remember (a boolean); the other three are behaviours and should be methods.'}}},

'3.2':{pts:{zh:['測試要包含一般情況、邊界情況（0、空字串、只有一個元素）和不合法的輸入。','使用他人的程式碼要遵守授權條款並註明出處；開源不代表沒有規則。','程式可能有意或無意地造成偏見，例如資料只來自某些族群，或設計時沒有考慮某些使用者。','重要的系統（醫療、交通、金融）出錯會造成真實損失，需要更多測試和檢查。'],
en:['Testing should cover normal cases, edge cases (0, the empty string, a single element) and invalid input.','Using someone else’s code means following its licence and crediting the source; open source still has rules.','Programs can be biased, on purpose or not: data drawn from only some groups, or design that ignores some users.','Errors in critical systems (health, transport, finance) cause real harm, so they need more testing and review.']},
chk:{q:{zh:'一位學生在網路上找到一段開源程式碼，想用在自己的專案裡。最恰當的做法是？',en:'A student finds open-source code online and wants to use it in a project. What is most appropriate?'},o:[{zh:'直接使用，開源的東西都可以隨便用',en:'Use it freely; open source has no conditions'},{zh:'確認授權條款，依規定使用並註明來源',en:'Check the licence, follow its terms and credit the source'},{zh:'把變數名稱改掉，就變成自己的程式',en:'Rename the variables so it becomes your own code'},{zh:'完全不能使用任何別人寫的程式碼',en:'Never use any code written by someone else'}],a:1,
why:{zh:'開源授權允許使用，但通常有條件，例如保留原作者資訊。改變數名稱不會讓它變成你的作品。',en:'Open-source licences allow use, usually with conditions such as keeping the author’s notice. Renaming variables does not make it your work.'}}},

'3.3':{pts:{zh:['類別的組成：instance variables、constructors、methods，通常照這個順序寫。','private 是以「類別」為單位：同一個類別的方法可以讀另一個同類別物件的 private 變數，例如在 equals 裡讀 <code>other.x</code>。','外面需要讀的資料提供 getter，需要改的提供 setter，並在 setter 裡檢查新值是否合法。','FRQ 寫類別時，instance variable 沒寫 private 會被扣分；方法通常是 public。'],
en:['A class contains instance variables, constructors and methods, usually written in that order.','private works per class: a method can read the private variables of another object of the same class, e.g. <code>other.x</code> inside equals.','Provide a getter for data others need to read and a setter for data they may change, checking in the setter that the new value is valid.','In an FRQ, instance variables that are not private lose points; methods are usually public.']},
chk:{q:{zh:'count 是 Counter 類別的 private 變數。在另一個類別裡寫 c.count = 5;（c 是 Counter 物件）會怎樣？',en:'count is a private variable of Counter. What happens if another class writes c.count = 5; (c is a Counter)?'},o:[{zh:'count 變成 5',en:'count becomes 5'},CE,{zh:'執行時錯誤',en:'A run-time error'},{zh:'count 不變，也沒有錯誤',en:'count is unchanged and there is no error'}],a:1,
why:{zh:'private 成員只有 Counter 類別自己的程式可以存取，其他類別存取會編譯錯誤。要改它必須透過 Counter 的 public 方法。',en:'Only code inside Counter can access its private members, so this does not compile. Other classes must go through a public method of Counter.'}}},

'3.4':{pts:{zh:['constructor 的參數常常和 instance variable 同名，這時要寫 <code>this.name = name;</code>（見 3.9）。','只要你寫了任何一個 constructor，Java 就<b>不會</b>再自動提供無參數的 constructor。','constructor 裡也可以設定不是來自參數的初始值，例如 <code>count = 0;</code>、<code>list = new ArrayList&lt;String&gt;();</code>','忘記在 constructor 裡 new 一個 ArrayList instance variable，它就是 null，第一次 add 就會 NullPointerException。'],
en:['Constructor parameters often share names with instance variables; then write <code>this.name = name;</code> (see 3.9).','Once you write any constructor, Java <b>no longer</b> supplies the no-argument one.','A constructor can also set values that do not come from parameters, such as <code>count = 0;</code> or <code>list = new ArrayList&lt;String&gt;();</code>','Forget to create an ArrayList instance variable in the constructor and it stays null; the first add throws a NullPointerException.']},
chk:{q:{zh:'Pet 類別只有一個 constructor：public Pet(String n)。下面哪一行會編譯錯誤？',en:'Pet has one constructor: public Pet(String n). Which line does not compile?'},o:['Pet p = new Pet("Mo");','Pet p = new Pet();','Pet p = null;','Pet[] ps = new Pet[3];'],a:1,
why:{zh:'類別已經寫了一個需要 String 的 constructor，Java 就不會再提供無參數的 constructor。new Pet[3] 只建立陣列，三個元素都是 null，不會呼叫 constructor。',en:'Because the class has a constructor taking a String, Java no longer provides a no-argument one. new Pet[3] only creates an array of three nulls and calls no constructor.'}}},

'3.5':{pts:{zh:['方法可以直接使用同一個物件的 instance variables 和其他方法，不用寫物件名稱。','accessor 只回傳值，不改任何東西；mutator 修改資料，通常是 void。','toString 的標頭一定是 <code>public String toString()</code>，回傳字串，不是印出來。','方法裡的區域變數在方法結束時就消失；需要記住的資料要存在 instance variable。'],
en:['A method can use its own object’s instance variables and other methods directly, without an object name.','An accessor returns a value and changes nothing; a mutator changes data and is usually void.','toString’s header is always <code>public String toString()</code>; it returns the string rather than printing it.','Local variables disappear when the method ends; data the object must remember belongs in an instance variable.']},
chk:{q:{zh:'下列哪一個 toString 方法標頭，println(物件) 時會被自動呼叫？',en:'Which toString header is called automatically by println(object)?'},o:['public void toString()','public String toString()','private String toString()','public String toString(String s)'],a:1,
why:{zh:'要覆寫 Object 的 toString，必須是 public、回傳 String、沒有參數。A 和 C 會編譯錯誤；D 是另一個多載的方法，println 不會呼叫它。',en:'To override Object’s toString it must be public, return a String and take no parameters. A and C do not compile; D is a separate overload that println never calls.'}}},

'3.6':{pts:{zh:['參數是基本型別：方法裡改參數，呼叫端完全不受影響。','參數是物件參考：透過參數呼叫 mutator 或改陣列元素，會改到原物件；但 <code>param = new …</code> 只改了方法裡的區域變數。','String 不可變，所以把 String 傳進方法，方法無論如何都改不到它。','回傳物件時回傳的是參考，呼叫端拿到的是同一個物件。'],
en:['Primitive parameter: changing it inside the method has no effect on the caller.','Object parameter: calling a mutator or changing an array element through it changes the original; but <code>param = new …</code> only changes the method’s local variable.','Strings are immutable, so a method can never change a String passed to it.','Returning an object returns a reference; the caller gets the same object.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`public static void change(int[] a, int n) {
    a[0] = 99;
    n = 99;
    a = new int[] {7};
}

// in main
int[] arr = {1, 2};
int x = 1;
change(arr, x);
System.out.println(arr[0] + " " + x);`,o:['1 1','99 1','7 1','99 99'],a:1,
why:{zh:'a 和 arr 指向同一個陣列，a[0] = 99 改到它；n 是 x 的複本；a = new ... 只讓方法裡的 a 指向新陣列，arr 不受影響。',en:'a and arr refer to the same array, so a[0] = 99 changes it; n is a copy of x; a = new ... only points the local a at a new array and leaves arr alone.'}}},

'3.7':{pts:{zh:['static 變數所有物件共用一份：在 constructor 裡寫 <code>count++</code> 可以算出總共建立了幾個物件。','常數通常寫成 <code>public static final</code>，例如 <code>Math.PI</code>。','從類別外面使用 public static 成員：<code>類別名稱.變數</code>、<code>類別名稱.方法()</code>。','instance 方法可以使用 static 變數和方法；反過來，static 方法不能直接用 instance 成員。'],
en:['A static variable has one copy shared by all objects; <code>count++</code> in the constructor counts how many objects were created.','Constants are usually <code>public static final</code>, like <code>Math.PI</code>.','From outside the class, use public static members as <code>ClassName.variable</code> or <code>ClassName.method()</code>.','Instance methods can use static variables and methods; static methods cannot use instance members directly.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`public class Ticket {
    private static int next = 1;
    private int id;
    public Ticket() {
        id = next;
        next++;
    }
    public int getId() { return id; }
}

// in main
Ticket a = new Ticket();
Ticket b = new Ticket();
Ticket c = new Ticket();
System.out.println(a.getId() + b.getId() + c.getId());`,o:['3','6','123','9'],a:1,
why:{zh:'next 只有一份，每建立一張票就加 1，所以 id 依序是 1、2、3。三個 int 相加是 6，不是字串串接。',en:'There is one shared next, increased with every ticket, so the ids are 1, 2 and 3. Adding three ints gives 6; this is not string concatenation.'}}},

'3.8':{pts:{zh:['區域變數在宣告它的大括號區塊結束後就不能用了，例如 for 迴圈裡宣告的 i。','同一個作用域裡不能宣告兩個同名的區域變數。','參數和 instance variable 同名時，方法裡的名字指的是參數（遮蔽）；<code>size = size + 1;</code> 只改到參數。','private：只有同一個類別；public：所有類別都可以用。'],
en:['A local variable cannot be used after the block it was declared in ends, such as an i declared in a for loop.','You cannot declare two local variables with the same name in the same scope.','When a parameter has the same name as an instance variable, the name means the parameter (shadowing): <code>size = size + 1;</code> changes only the parameter.','private: only the same class; public: every class.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`public class Box {
    private int size = 5;
    public void grow(int size) {
        size = size + 1;
    }
    public int getSize() { return size; }
}

// in main
Box b = new Box();
b.grow(10);
System.out.println(b.getSize());`,o:['5','6','11',CE],a:0,
why:{zh:'grow 裡的 size 指的是參數（遮蔽了 instance variable），參數變成 11 後方法就結束了，instance variable 還是 5。要寫 this.size = size + 1。',en:'Inside grow, size means the parameter, which hides the instance variable. The parameter becomes 11 and the method ends; the instance variable is still 5. You would need this.size = size + 1.'}}},

'3.9':{pts:{zh:['<code>this.x</code> 一定是 instance variable；單獨寫 <code>x</code> 時，會先找區域變數和參數。','名字沒有衝突時 this 可以省略：<code>name</code> 和 <code>this.name</code> 意思一樣。','<code>this</code> 可以當作引數，把目前的物件傳給別的方法，例如 <code>other.compareWith(this)</code>。','static 方法裡沒有「目前的物件」，寫 <code>this</code> 會編譯錯誤。'],
en:['<code>this.x</code> is always the instance variable; a bare <code>x</code> is looked up among local variables and parameters first.','With no name clash, this can be left out: <code>name</code> and <code>this.name</code> mean the same.','<code>this</code> can be passed as an argument to hand the current object to another method, e.g. <code>other.compareWith(this)</code>.','A static method has no current object, so using <code>this</code> there does not compile.']},
chk:{q:{zh:'Student 的 constructor 寫成 public Student(String name) { name = name; }。執行 new Student("Ann") 後，instance variable name 的值是？',en:'Student’s constructor is public Student(String name) { name = name; }. After new Student("Ann"), what is the instance variable name?'},o:['"Ann"','null','""',CE],a:1,
why:{zh:'兩個 name 都是參數（遮蔽），等於把參數指定給自己，instance variable 從來沒被設定，保持預設值 null。要寫 this.name = name;。',en:'Both names mean the parameter (shadowing), so the parameter is assigned to itself and the instance variable is never set; it keeps its default, null. Write this.name = name;.'}}},

/* ================= Unit 4 ================= */
'4.1':{pts:{zh:['只蒐集必要的資料（資料最小化），並清楚告訴使用者資料的用途。','匿名化不一定安全：把好幾個資料集合在一起，可能重新辨識出個人。','樣本不具代表性時，結論不能推論到全體。','設計程式時要考慮資料被濫用或外洩的後果，例如加密和存取權限。'],
en:['Collect only the data you need (data minimisation) and tell users clearly what it is for.','Anonymising is not always safe: combining several datasets can re-identify individuals.','If a sample is not representative, its conclusions do not apply to everyone.','Designers must consider misuse and leaks, with measures such as encryption and access control.']},
chk:{q:{zh:'一個 App 用某一所大學學生的資料訓練推薦系統，再推廣給全國的中學生使用。最大的問題是？',en:'An app trains its recommender on students at one university, then rolls it out to secondary-school students nationwide. What is the biggest problem?'},o:[{zh:'程式執行太慢',en:'The program runs too slowly'},{zh:'資料不具代表性，推薦結果可能有偏差',en:'The data is not representative, so recommendations may be biased'},{zh:'App 沒有使用 ArrayList',en:'The app does not use ArrayList'},{zh:'學生太多，記憶體不夠',en:'There are too many students for memory'}],a:1,
why:{zh:'大學生的資料不能代表中學生，用它訓練出來的系統對中學生可能不準確或不公平。',en:'University students do not represent secondary-school students, so a system trained on them may be inaccurate or unfair for the new users.'}}},

'4.2':{pts:{zh:['資料集常用陣列（筆數固定）或 ArrayList（筆數會變）存放。','每一筆是物件時，用 getter 取出需要的欄位，例如 <code>list.get(i).getScore()</code>。','處理前先想清楚要找什麼：總和、平均、最大值、符合條件的數量，或篩選出一部分。','平行陣列：<code>names[i]</code> 和 <code>scores[i]</code> 代表同一個人。考試偶爾會出現，但用物件比較清楚。'],
en:['Datasets are usually stored in arrays (fixed size) or ArrayLists (changing size).','When each record is an object, use getters for the fields you need, e.g. <code>list.get(i).getScore()</code>.','Decide what you are looking for first: a total, an average, a maximum, a count of matches, or a filtered subset.','Parallel arrays: <code>names[i]</code> and <code>scores[i]</code> describe the same person. They appear occasionally, but objects are clearer.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int[] temps = {28, 31, 25, 33, 30};
int hot = 0;
for (int t : temps) {
    if (t >= 30) {
        hot++;
    }
}
System.out.println(hot);`,o:['2','3','4','5'],a:1,
why:{zh:'31、33、30 都大於或等於 30，共 3 個。注意 30 也算（>=）。',en:'31, 33 and 30 are at least 30: three values. Note that 30 counts, because the test is >=.'}}},

'4.3':{pts:{zh:['<code>new int[n]</code> 的 n 可以是變數；<code>String[]</code> 的元素預設是 <code>null</code>。','初始化列表只能在宣告時用：<code>int[] a = {1, 2};</code>。之後要重新給值要寫 <code>a = new int[] {1, 2};</code>','陣列也是物件：<code>int[] b = a;</code> 讓兩個變數指向同一個陣列。','最後一個元素是 <code>arr[arr.length - 1]</code>。'],
en:['In <code>new int[n]</code>, n can be a variable; the elements of a <code>String[]</code> start as <code>null</code>.','An initializer list works only in a declaration: <code>int[] a = {1, 2};</code>. To reassign later, write <code>a = new int[] {1, 2};</code>','Arrays are objects: <code>int[] b = a;</code> makes both variables refer to the same array.','The last element is <code>arr[arr.length - 1]</code>.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int[] a = {1, 2, 3};
int[] b = a;
b[0] = 9;
System.out.println(a[0] + a.length);`,o:['4','12','93','10'],a:1,
why:{zh:'b = a 只複製參考，b[0] = 9 改到同一個陣列。a[0] + a.length 是兩個 int 相加：9 + 3 = 12。',en:'b = a copies only the reference, so b[0] = 9 changes the shared array. a[0] + a.length adds two ints: 9 + 3 = 12.'}}},

'4.4':{pts:{zh:['一般 for：<code>for (int i = 0; i &lt; arr.length; i++)</code>，可以讀寫 arr[i]；比較相鄰元素 arr[i] 和 arr[i + 1] 時，i 只能到 <code>arr.length - 2</code>。','for-each：<code>for (int v : arr)</code> 只能讀。物件陣列可以透過 v 呼叫 mutator 改物件內容，但不能換掉元素本身。','倒著走：<code>for (int i = arr.length - 1; i &gt;= 0; i--)</code>','只走訪一部分（例如偶數索引）時用 <code>i += 2</code>。'],
en:['A regular for, <code>for (int i = 0; i &lt; arr.length; i++)</code>, can read and write arr[i]; to compare arr[i] with arr[i + 1], i may go only up to <code>arr.length - 2</code>.','A for-each, <code>for (int v : arr)</code>, can only read. In an array of objects you can call mutators through v, but you cannot replace the elements.','Backwards: <code>for (int i = arr.length - 1; i &gt;= 0; i--)</code>','To visit only some elements (e.g. even indexes), use <code>i += 2</code>.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int[] a = {1, 2, 3};
for (int v : a) {
    v *= 10;
}
System.out.println(a[0] + a[1] + a[2]);`,o:['6','60','123',CE],a:0,
why:{zh:'for-each 的 v 是元素的複本，改 v 不會改到陣列。陣列還是 {1, 2, 3}，相加是 6。',en:'In a for-each, v is a copy of each element, so changing v does not change the array. It is still {1, 2, 3}, which adds up to 6.'}}},

'4.5':{pts:{zh:['最大值：<code>max</code> 的初始值設成 <code>arr[0]</code>，迴圈從 1 開始。','要找「位置」時記錄索引，不是記錄值。','左移一格：先存 arr[0]，再讓 <code>arr[i] = arr[i + 1]</code>（i 到 length − 2），最後把存起來的值放到最後。','反轉：交換 <code>arr[i]</code> 和 <code>arr[arr.length - 1 - i]</code>，只跑到一半，跑完全部會換回原樣。'],
en:['Maximum: start <code>max</code> at <code>arr[0]</code> and loop from 1.','When you need a position, record the index, not the value.','Shift left by one: save arr[0], set <code>arr[i] = arr[i + 1]</code> for i up to length − 2, then put the saved value at the end.','Reverse: swap <code>arr[i]</code> with <code>arr[arr.length - 1 - i]</code>, but only for the first half; going all the way swaps everything back.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int[] a = {1, 2, 3, 4};
for (int i = 1; i < a.length; i++) {
    a[i] = a[i - 1];
}
System.out.println(Arrays.toString(a));`,o:['[1, 1, 2, 3]','[1, 1, 1, 1]','[2, 3, 4, 4]','[1, 2, 3, 4]'],a:1,
why:{zh:'由左往右複製時，a[1] 先被改成 1，接著 a[2] = a[1] 拿到的也是 1，全部變成 1。想右移一格要從右往左做。',en:'Copying left to right, a[1] becomes 1 first, then a[2] = a[1] also gets 1, and so on: everything becomes 1. To shift right, work from right to left.'}}},

'4.6':{pts:{zh:['讀檔要 <code>import java.io.File;</code>、<code>import java.io.IOException;</code>、<code>import java.util.Scanner;</code>','常見寫法：<code>while (sc.hasNext()) { … sc.nextInt() … }</code>，讀到沒有資料為止。','<code>next()</code> 讀到空白為止的一個字，<code>nextLine()</code> 讀一整行。','一行裡有好幾個欄位時，可以用 <code>line.split(",")</code> 切成 String 陣列，再用 <code>Integer.parseInt</code> 轉成數字。'],
en:['Reading a file needs <code>import java.io.File;</code>, <code>import java.io.IOException;</code> and <code>import java.util.Scanner;</code>','A common pattern: <code>while (sc.hasNext()) { … sc.nextInt() … }</code>, reading until the data runs out.','<code>next()</code> reads one word up to whitespace; <code>nextLine()</code> reads a whole line.','When a line has several fields, <code>line.split(",")</code> splits it into a String array; convert numbers with <code>Integer.parseInt</code>.']},
chk:{q:{zh:'用 Scanner 讀檔時，為什麼方法標頭要加 throws IOException？',en:'Why does a method that reads a file with Scanner need throws IOException?'},o:[{zh:'讓程式跑得比較快',en:'It makes the program faster'},{zh:'檔案可能不存在，Java 要求處理這種 checked exception',en:'The file might not exist, and Java requires this checked exception to be handled'},{zh:'Scanner 只能在有 throws 的方法裡使用',en:'Scanner works only in methods with throws'},{zh:'為了自動關閉檔案',en:'It closes the file automatically'}],a:1,
why:{zh:'開檔可能失敗（例如檔案不存在），Java 規定這類 checked exception 要嘛處理、要嘛在標頭宣告 throws。',en:'Opening a file can fail (for example, if it does not exist). Java requires such checked exceptions to be either handled or declared with throws.'}}},

'4.7':{pts:{zh:['<code>Integer.MAX_VALUE</code>、<code>Integer.MIN_VALUE</code> 是 int 的上下限。','<code>Integer.parseInt(s)</code>、<code>Double.parseDouble(s)</code> 把字串轉成數字；字串不是數字會丟出 NumberFormatException。','兩個 Integer 物件比較內容要用 <code>equals</code>，或先轉成 int；<code>==</code> 比的是參考，結果不可靠。','null 的 Integer 自動轉成 int（unboxing）會丟出 NullPointerException。'],
en:['<code>Integer.MAX_VALUE</code> and <code>Integer.MIN_VALUE</code> are the limits of int.','<code>Integer.parseInt(s)</code> and <code>Double.parseDouble(s)</code> turn strings into numbers; a non-numeric string throws a NumberFormatException.','Compare two Integer objects with <code>equals</code>, or convert them to int first; <code>==</code> compares references and is unreliable.','Unboxing a null Integer to an int throws a NullPointerException.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`ArrayList<Integer> list = new ArrayList<Integer>();
list.add(5);
int x = list.get(0) + 1;
System.out.println(x);`,o:['6','51',CE,'5'],a:0,
why:{zh:'list.get(0) 回傳 Integer，參與運算時自動 unboxing 成 int 5，5 + 1 = 6。',en:'list.get(0) returns an Integer, which is unboxed to the int 5 in the expression: 5 + 1 = 6.'}}},

'4.8':{pts:{zh:['建立：<code>ArrayList&lt;String&gt; list = new ArrayList&lt;String&gt;();</code>，角括號裡只能放類別。','<code>add(i, x)</code> 的 i 可以是 0 到 size()（等於 size() 就是加到最後），超過會丟出 IndexOutOfBoundsException。','<code>set</code> 不改變長度；<code>add</code> 讓長度加 1；<code>remove</code> 讓長度減 1。','<code>set</code> 和 <code>remove</code> 都會回傳被取代或刪掉的元素，可以接起來用。'],
en:['Create one with <code>ArrayList&lt;String&gt; list = new ArrayList&lt;String&gt;();</code> Only class types go in the angle brackets.','In <code>add(i, x)</code>, i may be 0 to size() (size() means the end); anything larger throws an IndexOutOfBoundsException.','<code>set</code> keeps the size; <code>add</code> adds 1; <code>remove</code> subtracts 1.','<code>set</code> and <code>remove</code> both return the element replaced or removed, which you can use.']},
chk:{q:{zh:'list 原本是 [A, B, C]。執行後印出什麼？',en:'list starts as [A, B, C]. What is printed?'},code:`list.add(1, "X");
list.set(2, "Y");
list.remove(0);
System.out.println(list);`,o:['[X, Y, C]','[X, B, Y]','[A, Y, C]','[X, Y, B, C]'],a:0,
why:{zh:'add(1, "X") → [A, X, B, C]；set(2, "Y") 取代 B → [A, X, Y, C]；remove(0) 刪掉 A → [X, Y, C]。',en:'add(1, "X") gives [A, X, B, C]; set(2, "Y") replaces B, giving [A, X, Y, C]; remove(0) removes A, giving [X, Y, C].'}}},

'4.9':{pts:{zh:['一般 for：<code>for (int i = 0; i &lt; list.size(); i++)</code> 搭配 <code>list.get(i)</code>；for-each：<code>for (String s : list)</code>。','要刪除元素：倒著走，或用 while 而且刪除時不要 i++。','在走訪中新增元素到同一個清單：size() 會一直變大，小心無窮迴圈。','for-each 迴圈裡 add 或 remove，會丟出 ConcurrentModificationException。'],
en:['Regular for: <code>for (int i = 0; i &lt; list.size(); i++)</code> with <code>list.get(i)</code>; for-each: <code>for (String s : list)</code>.','To remove elements, go backwards, or use a while loop that does not i++ after a removal.','Adding to the list you are traversing makes size() keep growing; beware of an infinite loop.','Adding or removing inside a for-each loop throws a ConcurrentModificationException.']},
chk:{q:{zh:'a 原本是 [1, 2, 2, 3]。執行後印出什麼？',en:'a starts as [1, 2, 2, 3]. What is printed?'},code:`for (int i = 0; i < a.size(); i++) {
    if (a.get(i) == 2) {
        a.remove(i);
    }
}
System.out.println(a);`,o:['[1, 3]','[1, 2, 3]','[1, 2, 2, 3]','IndexOutOfBoundsException'],a:1,
why:{zh:'i = 1 時刪掉第一個 2，後面的元素往前補，第二個 2 移到索引 1；接著 i++ 變成 2，看的是 3，第二個 2 被跳過了。',en:'At i = 1 the first 2 is removed and the rest shift left, so the second 2 moves to index 1. Then i++ makes i = 2, which looks at 3: the second 2 is skipped.'}}},

'4.10':{pts:{zh:['回傳新清單：先 <code>ArrayList&lt;String&gt; result = new ArrayList&lt;String&gt;();</code>，最後 <code>return result;</code>','物件清單：先 <code>get(i)</code> 拿到物件，再呼叫 getter，例如 <code>list.get(i).getPrice()</code>。','插入並保持排序：找到第一個比新值大的位置 i，<code>add(i, x)</code>；找不到就加到最後。','FRQ 第 3 題可以到「FRQ 練習」用測試檢查你的寫法。'],
en:['To return a new list, start with <code>ArrayList&lt;String&gt; result = new ArrayList&lt;String&gt;();</code> and end with <code>return result;</code>','For a list of objects, get the object with <code>get(i)</code>, then call a getter: <code>list.get(i).getPrice()</code>.','To insert and keep the list sorted, find the first position i whose element is larger and <code>add(i, x)</code>; if there is none, add at the end.','You can check FRQ Question 3 answers with tests under “FRQ practice”.']},
chk:{q:{zh:'要把 ArrayList<Integer> nums 裡所有偶數從 nums 刪掉，哪一種走訪方式最不容易出錯？',en:'You want to remove every even number from ArrayList<Integer> nums. Which traversal is least error-prone?'},o:[{zh:'for-each 迴圈，遇到偶數就 remove',en:'A for-each loop that removes each even number'},{zh:'由前往後的 for 迴圈，遇到偶數就 remove，然後 i++',en:'A forward for loop that removes each even number and then does i++'},{zh:'由後往前的 for 迴圈，遇到偶數就 remove',en:'A backward for loop that removes each even number'},{zh:'不能從 ArrayList 刪除元素',en:'You cannot remove from an ArrayList'}],a:2,
why:{zh:'由後往前刪除時，往前補的元素都是已經檢查過的，不會跳過。for-each 裡 remove 會丟出例外；由前往後又照常 i++ 會跳過相鄰的偶數。',en:'Going backwards, the elements that shift are ones already checked, so nothing is skipped. Removing in a for-each throws an exception; going forwards with i++ every time skips adjacent even numbers.'}}},

'4.11':{pts:{zh:['建立：<code>int[][] m = new int[3][4];</code>，或用初始化列表 <code>{{1, 2}, {3, 4}}</code>。','<code>m[r]</code> 是一整列（一維陣列），可以傳給需要 <code>int[]</code> 的方法。','最後一格是 <code>m[m.length - 1][m[0].length - 1]</code>。','預設值和一維陣列一樣：int 是 0，boolean 是 false，String 是 null。'],
en:['Create one with <code>int[][] m = new int[3][4];</code> or an initializer list like <code>{{1, 2}, {3, 4}}</code>.','<code>m[r]</code> is a whole row (a 1D array) and can be passed to a method that takes an <code>int[]</code>.','The last cell is <code>m[m.length - 1][m[0].length - 1]</code>.','Default values are as for 1D arrays: 0 for int, false for boolean, null for String.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int[][] m = new int[3][5];
System.out.println(m.length + " " + m[0].length);`,o:['3 5','5 3','15','3 3'],a:0,
why:{zh:'new int[3][5] 是 3 列 5 行。m.length 是列數 3，m[0].length 是第 0 列的長度，也就是行數 5。',en:'new int[3][5] has 3 rows and 5 columns. m.length is the number of rows, 3; m[0].length is the length of row 0, the number of columns, 5.'}}},

'4.12':{pts:{zh:['列優先（row-major）：<code>for (int r = 0; r &lt; m.length; r++)</code> 裡面 <code>for (int c = 0; c &lt; m[0].length; c++)</code>。','行優先（column-major）：外圈 <code>c &lt; m[0].length</code>，內圈 <code>r &lt; m.length</code>，存取還是 <code>m[r][c]</code>。','巢狀 for-each：<code>for (int[] row : m)</code> 裡面 <code>for (int v : row)</code>，只能讀。','最常見的錯誤是把 <code>m.length</code> 和 <code>m[0].length</code> 寫反，遇到非正方形的陣列就會超出範圍。'],
en:['Row-major: <code>for (int r = 0; r &lt; m.length; r++)</code> around <code>for (int c = 0; c &lt; m[0].length; c++)</code>.','Column-major: the outer loop is <code>c &lt; m[0].length</code> and the inner <code>r &lt; m.length</code>; you still access <code>m[r][c]</code>.','Nested for-each: <code>for (int[] row : m)</code> around <code>for (int v : row)</code>, read-only.','The most common bug is swapping <code>m.length</code> and <code>m[0].length</code>, which goes out of bounds on a non-square array.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int[][] m = {{1, 2, 3}, {4, 5, 6}};
for (int c = 0; c < m[0].length; c++) {
    for (int r = 0; r < m.length; r++) {
        System.out.print(m[r][c]);
    }
}`,o:['123456','142536','654321','ArrayIndexOutOfBoundsException'],a:1,
why:{zh:'外圈跑行、內圈跑列，是行優先：第 0 行 1、4，第 1 行 2、5，第 2 行 3、6。',en:'The outer loop is over columns and the inner over rows, so this is column-major: column 0 gives 1, 4; column 1 gives 2, 5; column 2 gives 3, 6.'}}},

'4.13':{pts:{zh:['某一列的總和：固定 r，讓 c 從 0 跑到 <code>m[r].length - 1</code>。','某一行的總和：固定 c，讓 r 從 0 跑到 <code>m.length - 1</code>。','正方形的主對角線是 <code>m[i][i]</code>，副對角線是 <code>m[i][m.length - 1 - i]</code>。','看鄰居之前先確認索引在範圍內：<code>r &gt; 0</code> 才能看 <code>m[r - 1][c]</code>。'],
en:['Sum of a row: fix r and run c from 0 to <code>m[r].length - 1</code>.','Sum of a column: fix c and run r from 0 to <code>m.length - 1</code>.','In a square array the main diagonal is <code>m[i][i]</code> and the other diagonal is <code>m[i][m.length - 1 - i]</code>.','Check the index is in range before reading a neighbour: only look at <code>m[r - 1][c]</code> when <code>r &gt; 0</code>.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int[][] m = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
int s = 0;
for (int i = 0; i < m.length; i++) {
    s += m[i][m.length - 1 - i];
}
System.out.println(s);`,o:['15','12','45','24'],a:0,
why:{zh:'這是副對角線：m[0][2] = 3、m[1][1] = 5、m[2][0] = 7，加起來是 15。',en:'This is the other diagonal: m[0][2] = 3, m[1][1] = 5 and m[2][0] = 7, which add up to 15.'}}},

'4.14':{pts:{zh:['回傳索引的線性搜尋：迴圈裡找到就 <code>return i;</code>，迴圈<b>結束後</b>才 <code>return -1;</code>','ArrayList 用 <code>get(i)</code>；String 和其他物件用 <code>equals</code> 比較。','搜尋物件時比較它的某個欄位，例如 <code>list.get(i).getName().equals(target)</code>。','要找「最後一個」符合的，可以倒著走，或一路記錄最後一次找到的位置。'],
en:['A linear search returning an index does <code>return i;</code> inside the loop when found, and <code>return -1;</code> only <b>after</b> the loop.','Use <code>get(i)</code> for an ArrayList, and <code>equals</code> for Strings and other objects.','When searching objects, compare one of their fields: <code>list.get(i).getName().equals(target)</code>.','To find the last match, search backwards, or keep recording the most recent position found.']},
chk:{q:{zh:'find(new int[] {4, 7, 9}, 7) 回傳什麼？',en:'What does find(new int[] {4, 7, 9}, 7) return?'},code:`public static int find(int[] a, int t) {
    for (int i = 0; i < a.length; i++) {
        if (a[i] == t) {
            return i;
        } else {
            return -1;
        }
    }
    return -1;
}`,o:['1','-1','0',CE],a:1,
why:{zh:'第一圈 a[0] 是 4，不等於 7，就走 else 回傳 -1，後面的元素根本沒看。return -1 應該放在迴圈外面。',en:'On the first pass a[0] is 4, not 7, so the else returns -1 without looking at the rest. The return -1 belongs after the loop.'}}},

'4.15':{pts:{zh:['選擇排序：第 k 輪結束後，前 k 個位置放的是最小的 k 個元素，而且已經排好，之後不會再動。','插入排序：第 k 輪結束後，前 k + 1 個元素彼此之間排好了，但不一定是全體最小的。','選擇排序的比較次數固定，和資料原本的順序無關；插入排序遇到幾乎排好的資料特別快。','交換兩個元素要用暫存變數：<code>int tmp = a[i]; a[i] = a[j]; a[j] = tmp;</code>'],
en:['Selection sort: after pass k, the first k positions hold the k smallest elements in order and never move again.','Insertion sort: after pass k, the first k + 1 elements are in order among themselves, but are not necessarily the smallest overall.','Selection sort always makes the same number of comparisons; insertion sort is especially fast on nearly sorted data.','Swapping two elements needs a temporary variable: <code>int tmp = a[i]; a[i] = a[j]; a[j] = tmp;</code>']},
chk:{q:{zh:'陣列 {5, 3, 8, 1, 4} 用選擇排序（每一輪把剩下最小的換到前面），第一輪結束後是？',en:'The array {5, 3, 8, 1, 4} is sorted by selection sort (each pass swaps the smallest remaining element to the front). What is it after the first pass?'},o:['{1, 3, 8, 5, 4}','{3, 5, 8, 1, 4}','{1, 5, 3, 8, 4}','{1, 3, 4, 5, 8}'],a:0,
why:{zh:'第一輪找出最小值 1（索引 3），和索引 0 的 5 交換，其他位置不動。B 是插入排序第一輪的結果。',en:'The first pass finds the minimum, 1 (index 3), and swaps it with the 5 at index 0; nothing else moves. B is the result of the first pass of insertion sort.'}}},

'4.16':{pts:{zh:['追蹤遞迴：把每次呼叫寫成一行，例如 <code>f(4) = 4 + f(3)</code>，一路展開到基本情況，再往回代入。','遞迴呼叫<b>之後</b>還有程式（例如 print）時，要等呼叫回來才執行，所以順序會反過來。','每一層呼叫都有自己的參數和區域變數。逐步執行時可以看到 Stack 上一層一層的框架。','任何遞迴都可以改寫成迴圈。AP 只要求會追蹤遞迴，不要求自己寫。'],
en:['To trace recursion, write each call on its own line, e.g. <code>f(4) = 4 + f(3)</code>, expand down to the base case, then substitute back up.','Code that comes <b>after</b> the recursive call (such as a print) runs only when the call returns, so the order is reversed.','Each call has its own parameters and local variables; in the step-through you can see the frames stack up.','Any recursion can be rewritten as a loop. AP asks you to trace recursion, not to write it.']},
chk:{q:{zh:'p(3) 會印出什麼？',en:'What does p(3) print?'},code:`public static void p(int n) {
    if (n > 0) {
        p(n - 1);
        System.out.print(n);
    }
}`,o:['321','123','3210','0123'],a:1,
why:{zh:'print 在遞迴呼叫之後，要等 p(2)、p(1)、p(0) 都回來才印。最深的 p(1) 最先印，所以順序是 1、2、3。p(0) 什麼都不印。',en:'The print comes after the recursive call, so it waits for p(2), p(1) and p(0) to return. The deepest, p(1), prints first, giving 1, 2, 3. p(0) prints nothing.'}}},

'4.17':{pts:{zh:['二分搜尋的前提是資料已經排序；每一步看中間的元素，<code>mid = (low + high) / 2</code>。','每次排除一半：1000 筆最多大約 10 次比較，100 萬筆大約 20 次。','合併排序：一直切成兩半直到只剩 1 個元素，再兩兩合併；合併時每次從兩個已排序的部分挑比較小的。','常見考法：「找某個值時，依序和哪些元素比較過」、「合併排序最後一次合併前，兩半各是什麼」。'],
en:['Binary search needs sorted data; each step looks at the middle element, <code>mid = (low + high) / 2</code>.','Each step discards half: about 10 comparisons for 1,000 items and about 20 for a million.','Merge sort splits in half until single elements remain, then merges pairs, each time taking the smaller front element of the two sorted halves.','Typical questions: “which elements are compared when searching for a value” and “what are the two halves before the final merge”.']},
chk:{q:{zh:'在已排序陣列 {2, 5, 8, 12, 16, 23, 38, 56, 72, 91} 用二分搜尋找 23，第一次和第二次比較的元素是？',en:'Binary search for 23 in the sorted array {2, 5, 8, 12, 16, 23, 38, 56, 72, 91}. Which elements are compared first and second?'},o:[{zh:'16 和 56',en:'16, then 56'},{zh:'16 和 23',en:'16, then 23'},{zh:'12 和 38',en:'12, then 38'},{zh:'38 和 23',en:'38, then 23'}],a:0,
why:{zh:'low = 0、high = 9，mid = 4，比較 16；23 比較大，low = 5，mid = (5 + 9) / 2 = 7，比較 56。第三次 mid = 5 才找到 23。',en:'low = 0 and high = 9 give mid = 4, so 16 is compared first; 23 is larger, so low = 5 and mid = (5 + 9) / 2 = 7, comparing 56. Only on the third step, mid = 5, is 23 found.'}}}
};
for(const u of window.AP_UNITS)for(const l of u.lessons)if(M[l.n])Object.assign(l,M[l.n]);
})();
