/* Unit 1–2 每一課的補充：pts 重點整理（可含 HTML）、chk 隨堂小測（q / why 是純文字）。載入順序要在 ap-content*.js 之後 */
(function(){
const CE={zh:'編譯錯誤',en:'Compile-time error'};
const M={
'1.1':{pts:{zh:['<b>編譯錯誤</b>：程式根本不會開始執行，例如少分號、型別不合、變數沒宣告。','<b>執行時錯誤</b>：編譯過了，執行到某一行才當掉，例如除以零、索引超出範圍、對 <code>null</code> 呼叫方法。','<b>邏輯錯誤</b>：沒有任何錯誤訊息，但答案不對，最難找，要靠測試和追蹤。','Java 區分大小寫：<code>String</code> 和 <code>string</code>、<code>main</code> 和 <code>Main</code> 是不同的名字。'],
en:['<b>Compile-time errors</b> stop the program from running at all: a missing semicolon, mismatched types, an undeclared variable.','<b>Run-time errors</b> compile fine but crash at a particular line: dividing by zero, an index out of bounds, calling a method on <code>null</code>.','<b>Logic errors</b> give no message, just a wrong answer. They are the hardest to find; you need testing and tracing.','Java is case-sensitive: <code>String</code> and <code>string</code>, or <code>main</code> and <code>Main</code>, are different names.']},
chk:{q:{zh:'下列哪一個是執行時錯誤（run-time error）？',en:'Which of these is a run-time error?'},o:[{zh:'少了分號',en:'A missing semicolon'},'int x = "5";','int y = 10 / 0;',{zh:'把 (a + b) / 2 寫成 a + b / 2',en:'Writing a + b / 2 instead of (a + b) / 2'}],a:2,
why:{zh:'10 / 0 可以編譯，執行時才丟出 ArithmeticException。少分號和型別不合是編譯錯誤；最後一個能跑但答案錯，是邏輯錯誤。',en:'10 / 0 compiles, and throws an ArithmeticException when run. A missing semicolon and a type mismatch are compile-time errors; the last one runs but gives the wrong answer, a logic error.'}}},

'1.2':{pts:{zh:['<code>int</code> 是整數（大約 ±21 億），<code>double</code> 是有小數的數，<code>boolean</code> 只有 <code>true</code> 和 <code>false</code>。','區域變數在使用前一定要先給值，否則編譯錯誤。','<code>final</code> 宣告常數，給值後不能再改，習慣用全大寫命名：<code>final int MAX = 10;</code>','命名規則：字母、數字、底線、$，不能以數字開頭，不能用關鍵字。慣例是 camelCase，例如 <code>totalScore</code>。'],
en:['<code>int</code> holds whole numbers (about ±2.1 billion), <code>double</code> holds numbers with decimals, and <code>boolean</code> holds only <code>true</code> or <code>false</code>.','A local variable must be given a value before it is used, or the code will not compile.','<code>final</code> declares a constant that cannot change once set; by convention it is all capitals: <code>final int MAX = 10;</code>','Names may use letters, digits, _ and $, cannot start with a digit and cannot be keywords. The convention is camelCase, e.g. <code>totalScore</code>.']},
chk:{q:{zh:'下列哪一個宣告會造成編譯錯誤？',en:'Which declaration causes a compile-time error?'},o:['double d = 5;','int n = 5.0;','boolean b = 3 > 2;','String s = null;'],a:1,
why:{zh:'5.0 是 double，存進 int 可能遺失資料，Java 不會自動轉換，要寫 (int) 5.0。反過來 int 存進 double 會自動轉換，5 變成 5.0。',en:'5.0 is a double; storing it in an int could lose data, so Java will not convert it automatically. You would write (int) 5.0. The other way, an int stored in a double is converted automatically: 5 becomes 5.0.'}}},

'1.3':{pts:{zh:['<code>%</code> 是取餘數：<code>17 % 5</code> 是 2。<code>n % 2 == 0</code> 判斷偶數，<code>n % 10</code> 取個位數。','只要有一邊是 double，結果就是 double：<code>7 / 2.0</code> 是 3.5。','int 除以 0 會丟出 <code>ArithmeticException</code>。','字串用 <code>+</code> 串接，由左往右算：<code>"" + 1 + 2</code> 是 <code>"12"</code>，<code>1 + 2 + ""</code> 是 <code>"3"</code>。'],
en:['<code>%</code> gives the remainder: <code>17 % 5</code> is 2. <code>n % 2 == 0</code> tests for even numbers, and <code>n % 10</code> gives the last digit.','If either side is a double, the result is a double: <code>7 / 2.0</code> is 3.5.','Dividing an int by 0 throws an <code>ArithmeticException</code>.','<code>+</code> joins strings, working left to right: <code>"" + 1 + 2</code> is <code>"12"</code>, but <code>1 + 2 + ""</code> is <code>"3"</code>.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:'System.out.println(17 % 5 + 7 / 2 * 2);',o:['8','9','9.0','7'],a:0,
why:{zh:'先算 % / *（由左往右）：17 % 5 = 2，7 / 2 = 3（整數除法），3 * 2 = 6，最後 2 + 6 = 8。',en:'%, / and * come first, left to right: 17 % 5 = 2, 7 / 2 = 3 (integer division), 3 * 2 = 6, and finally 2 + 6 = 8.'}}},

'1.4':{pts:{zh:['宣告和給值可以分開寫（<code>int x; x = 5;</code>），也可以一起寫（<code>int x = 5;</code>）。','指定時型別要相容：int 可以存進 double，反過來要轉型。','Scanner 要 <code>import java.util.Scanner;</code>，用 <code>new Scanner(System.in)</code> 建立。','<code>nextInt()</code> 後面接 <code>nextLine()</code>，會讀到同一行剩下的空字串；要先多呼叫一次 <code>nextLine()</code> 把換行吃掉。'],
en:['Declaring and assigning can be separate (<code>int x; x = 5;</code>) or combined (<code>int x = 5;</code>).','The types must be compatible: an int can be stored in a double, but the reverse needs a cast.','Scanner needs <code>import java.util.Scanner;</code> and is created with <code>new Scanner(System.in)</code>.','A <code>nextLine()</code> right after <code>nextInt()</code> reads the empty rest of that line; call <code>nextLine()</code> once more to consume the line break first.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int a = 3;
int b = 5;
a = b;
b = a;
System.out.println(a + " " + b);`,o:['5 3','3 5','5 5','3 3'],a:2,
why:{zh:'a = b 之後 a 是 5；b = a 再把 5 存回 b。原本的 3 已經被蓋掉了。要交換兩個變數，必須先用第三個變數暫存。',en:'After a = b, a is 5; then b = a stores 5 back into b. The original 3 has been overwritten. To swap two variables you need a third, temporary variable.'}}},

'1.5':{pts:{zh:['<code>(int)</code> 是截斷不是四捨五入：<code>(int) 3.99</code> 是 3，<code>(int) -3.99</code> 是 -3。','四捨五入到整數：正數用 <code>(int) (x + 0.5)</code>，負數用 <code>(int) (x - 0.5)</code>。','轉型只作用在緊接著的那個值：<code>(double) 7 / 2</code> 是 3.5（先轉 7 再除），<code>(double) (7 / 2)</code> 是 3.0（先做整數除法）。','<code>Integer.MIN_VALUE - 1</code> 也會溢位，變成 <code>Integer.MAX_VALUE</code>。'],
en:['<code>(int)</code> truncates, it does not round: <code>(int) 3.99</code> is 3 and <code>(int) -3.99</code> is -3.','To round to the nearest integer, use <code>(int) (x + 0.5)</code> for positive numbers and <code>(int) (x - 0.5)</code> for negative ones.','A cast applies only to the value right after it: <code>(double) 7 / 2</code> is 3.5 (7 is converted first), but <code>(double) (7 / 2)</code> is 3.0 (integer division happens first).','<code>Integer.MIN_VALUE - 1</code> also overflows, becoming <code>Integer.MAX_VALUE</code>.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`double a = (double) (7 / 2);
double b = (double) 7 / 2;
System.out.println(a + " " + b);`,o:['3.5 3.5','3.0 3.5','3.0 3.0','3.5 3.0'],a:1,
why:{zh:'a：括號裡的 7 / 2 先做整數除法得到 3，再轉成 3.0。b：先把 7 轉成 7.0，再除以 2 得到 3.5。',en:'For a, 7 / 2 in the parentheses is integer division, giving 3, which then becomes 3.0. For b, 7 becomes 7.0 first, and 7.0 / 2 is 3.5.'}}},

'1.6':{pts:{zh:['<code>x += 1</code>、<code>x = x + 1</code>、<code>x++</code> 效果一樣。','<code>x /= 2</code> 對 int 也是整數除法：x 是 7 時結果是 3。','<code>x *= 2 + 3</code> 是 <code>x = x * (2 + 3)</code>，右邊整個先算完。','迴圈裡最常見的兩種寫法：累加 <code>sum += x;</code>、計數 <code>count++;</code>'],
en:['<code>x += 1</code>, <code>x = x + 1</code> and <code>x++</code> all do the same thing.','<code>x /= 2</code> on an int is still integer division: if x is 7 the result is 3.','<code>x *= 2 + 3</code> means <code>x = x * (2 + 3)</code>: the whole right side is evaluated first.','The two most common patterns in loops: accumulating with <code>sum += x;</code> and counting with <code>count++;</code>']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int x = 10;
x *= 2 + 3;
x %= 7;
System.out.println(x);`,o:['1','6','23','2'],a:0,
why:{zh:'x *= 2 + 3 是 x = x * (2 + 3) = 50，不是 10 * 2 + 3。接著 50 % 7 = 1。',en:'x *= 2 + 3 means x = x * (2 + 3) = 50, not 10 * 2 + 3. Then 50 % 7 = 1.'}}},

'1.7':{pts:{zh:['API 文件會列出每個類別的 constructor 和方法：名稱、參數、回傳型別、做什麼。會讀文件就會用陌生的類別。','屬性（attributes）用 instance variables 存，行為（behaviors）用方法表示。','<code>java.lang</code> 自動引入；其他套件要 <code>import</code>，例如 <code>import java.util.ArrayList;</code> 或 <code>import java.util.*;</code>','考試附的 Java Quick Reference 只列出考試範圍內常用類別的方法（例如 String、Math、ArrayList）。FRQ 用這些和題目給的方法就夠了。'],
en:['API documentation lists each class’s constructors and methods: name, parameters, return type and what it does. If you can read the documentation, you can use an unfamiliar class.','Attributes are stored in instance variables; behaviours are written as methods.','<code>java.lang</code> is imported automatically; other packages need <code>import</code>, e.g. <code>import java.util.ArrayList;</code> or <code>import java.util.*;</code>','The Java Quick Reference provided in the exam lists the methods of the commonly used classes in the course (such as String, Math and ArrayList). Those, plus the methods a question gives you, are enough for the FRQs.']},
chk:{q:{zh:'下列哪一個類別不需要 import 就可以直接使用？',en:'Which class can be used without an import?'},o:['Scanner','ArrayList','Math','File'],a:2,
why:{zh:'Math 在 java.lang 套件裡，每個程式都自動引入。Scanner 和 ArrayList 在 java.util，File 在 java.io，都要 import。',en:'Math is in java.lang, which every program imports automatically. Scanner and ArrayList are in java.util and File is in java.io, so they all need an import.'}}},

'1.8':{pts:{zh:['註解不會改變執行結果。FRQ 不會因為寫了註解加分，所以不用花時間寫。','Javadoc 常見標籤：<code>@param</code> 說明參數，<code>@return</code> 說明回傳值。FRQ 題目就是用這種格式描述方法。','前置條件不成立時，方法怎麼做都可以。FRQ 不需要自己檢查前置條件，多寫檢查不扣分，但浪費時間。','讀 FRQ 時先把 Precondition 劃起來，它常常告訴你哪些情況不用處理，例如「陣列至少有一個元素」。'],
en:['Comments do not change what the program does. FRQs give no credit for comments, so do not spend time on them.','Common Javadoc tags: <code>@param</code> describes a parameter and <code>@return</code> the return value. FRQs describe methods in this format.','If a precondition is not met, the method may do anything. In an FRQ you need not check preconditions; checking costs no points but wastes time.','When reading an FRQ, underline the preconditions: they often tell you which cases you can ignore, such as “the array has at least one element”.']},
chk:{q:{zh:'FRQ 題目寫 Precondition: arr.length > 0。寫這個方法時應該怎麼處理空陣列？',en:'An FRQ says Precondition: arr.length > 0. How should your method handle an empty array?'},o:[{zh:'一開始先檢查 arr.length == 0，是的話回傳 -1',en:'Check arr.length == 0 first and return -1 if so'},{zh:'不用處理，可以直接假設 arr 至少有一個元素',en:'No need: you may assume arr has at least one element'},{zh:'要用 try/catch 處理空陣列',en:'Use try/catch to handle an empty array'},{zh:'必須在註解裡寫出前置條件，否則扣分',en:'You must repeat the precondition in a comment or lose points'}],a:1,
why:{zh:'前置條件是呼叫者的保證，題目已經保證 arr 不是空的，方法可以直接假設它成立。',en:'A precondition is a guarantee from the caller. The question promises arr is not empty, so the method can simply assume it.'}}},

'1.9':{pts:{zh:['方法標頭的順序：存取修飾字、（static）、回傳型別、名稱、(參數列表)，例如 <code>public static int max(int a, int b)</code>。','多載看的是參數的個數、型別、順序；只有回傳型別不同不算多載，會編譯錯誤。','呼叫時引數的個數、型別、順序都要和參數對上（int 可以傳給 double 參數）。','<code>return</code> 會立刻結束方法，後面的程式不會執行。'],
en:['A method header goes: access modifier, (static), return type, name, (parameter list), e.g. <code>public static int max(int a, int b)</code>.','Overloads differ in the number, types or order of parameters. Differing only in return type is not overloading and will not compile.','A call must match the parameters in number, type and order (an int can be passed to a double parameter).','<code>return</code> ends the method immediately; nothing after it runs.']},
chk:{q:{zh:'下列哪一組方法放在同一個類別裡會編譯錯誤？',en:'Which pair of methods cannot both be in the same class?'},o:['int f(int a)  /  int f(double a)','int f(int a)  /  double f(int a)','int f(int a)  /  int f(int a, int b)','void f()  /  int f(int a)'],a:1,
why:{zh:'簽章只看名稱和參數列表。B 的兩個方法名稱和參數都一樣，只有回傳型別不同，編譯器無法分辨呼叫 f(3) 時要用哪一個。',en:'A signature is only the name and parameter list. The two methods in B have the same name and parameters and differ only in return type, so the compiler cannot tell which one f(3) means.'}}},

'1.10':{pts:{zh:['類別方法用 <code>類別名稱.方法名稱(引數)</code> 呼叫，例如 <code>Math.abs(-3)</code>、<code>Integer.parseInt("12")</code>。','在同一個類別裡可以省略類別名稱，直接寫 <code>helper(5)</code>。','void 方法沒有回傳值，不能放在運算式或 println 裡。','引數可以是運算式，會先算出值再傳入：<code>Math.max(a + 1, b * 2)</code>。'],
en:['A class method is called as <code>ClassName.methodName(arguments)</code>, e.g. <code>Math.abs(-3)</code> or <code>Integer.parseInt("12")</code>.','Inside the same class you can leave out the class name and just write <code>helper(5)</code>.','A void method returns nothing, so it cannot be used in an expression or inside println.','Arguments can be expressions; they are evaluated before being passed: <code>Math.max(a + 1, b * 2)</code>.']},
chk:{q:{zh:'public static void greet(String name) 會印出一行問候。下面哪一行會編譯錯誤？',en:'public static void greet(String name) prints a greeting. Which line does not compile?'},o:['greet("Amy");','String s = greet("Amy");','greet("A" + "my");','Main.greet("Amy");'],a:1,
why:{zh:'greet 是 void 方法，沒有回傳值，所以不能存進變數。',en:'greet is a void method; it returns nothing, so its result cannot be stored in a variable.'}}},

'1.11':{pts:{zh:['常用方法：<code>Math.abs(x)</code>、<code>Math.pow(a, b)</code>、<code>Math.sqrt(x)</code>、<code>Math.random()</code>。','產生 min 到 max（包含兩端）的隨機整數：<code>(int) (Math.random() * (max - min + 1)) + min</code>','例如骰子 1–6：<code>(int) (Math.random() * 6) + 1</code>。括號很重要：<code>(int) Math.random() * 6</code> 永遠是 0。','<code>Math.pow</code> 和 <code>Math.sqrt</code> 回傳 double，存進 int 要轉型：<code>int p = (int) Math.pow(2, 10);</code>'],
en:['Common methods: <code>Math.abs(x)</code>, <code>Math.pow(a, b)</code>, <code>Math.sqrt(x)</code> and <code>Math.random()</code>.','A random integer from min to max inclusive: <code>(int) (Math.random() * (max - min + 1)) + min</code>','For a die, 1 to 6: <code>(int) (Math.random() * 6) + 1</code>. The parentheses matter: <code>(int) Math.random() * 6</code> is always 0.','<code>Math.pow</code> and <code>Math.sqrt</code> return a double; storing one in an int needs a cast: <code>int p = (int) Math.pow(2, 10);</code>']},
chk:{q:{zh:'哪一個運算式會產生 5 到 10（包含 5 和 10）的隨機整數？',en:'Which expression gives a random integer from 5 to 10 inclusive?'},o:['(int) (Math.random() * 10) + 5','(int) (Math.random() * 6) + 5','(int) Math.random() * 6 + 5','(int) (Math.random() * 5) + 5'],a:1,
why:{zh:'共有 10 − 5 + 1 = 6 種可能，所以乘以 6，再加上最小值 5。A 會產生 5 到 14；C 先把 random() 轉成 int，永遠是 0，結果永遠是 5；D 只會產生 5 到 9。',en:'There are 10 − 5 + 1 = 6 possible values, so multiply by 6 and add the minimum, 5. A gives 5 to 14; C casts random() to an int first, which is always 0, so it always gives 5; D gives only 5 to 9.'}}},

'1.12':{pts:{zh:['類別定義「有哪些資料、能做什麼」；物件是實際存在記憶體裡的一份，各自有自己的 instance variables。','同一個類別可以建立任意多個物件，改其中一個不會影響其他的（除非兩個變數指向同一個物件）。','類別名稱慣例是大寫開頭（<code>Dog</code>），變數和方法是小寫開頭（<code>myDog</code>、<code>bark()</code>）。','變數的型別是類別名稱：<code>Dog d</code> 表示 d 可以指向一個 Dog 物件。'],
en:['A class defines what data there is and what can be done; an object is one actual copy in memory, with its own instance variables.','A class can have any number of objects, and changing one does not affect the others (unless two variables refer to the same object).','By convention class names start with a capital (<code>Dog</code>), and variables and methods with a lowercase letter (<code>myDog</code>, <code>bark()</code>).','A class name can be used as a variable type: <code>Dog d</code> means d can refer to a Dog object.']},
chk:{q:{zh:'關於類別和物件，下列哪一個敘述正確？',en:'Which statement about classes and objects is true?'},o:[{zh:'一個類別只能建立一個物件',en:'A class can have only one object'},{zh:'同一個類別的兩個物件，instance variables 的值一定一樣',en:'Two objects of the same class always have the same instance variable values'},{zh:'類別是設計圖，物件是依照它建立出來的實例',en:'A class is a blueprint, and an object is an instance built from it'},{zh:'不需要類別也可以用 new 建立物件',en:'You can create an object with new without any class'}],a:2,
why:{zh:'一個類別可以建立很多物件，每個物件有自己的資料，值可以不同。每個物件都一定屬於某個類別。',en:'A class can produce many objects, each with its own data, which can differ. Every object belongs to some class.'}}},

'1.13':{pts:{zh:['建立物件的三個步驟：宣告變數（<code>Dog d</code>）、<code>new</code> 建立物件並執行 constructor、把參考存進變數。','呼叫哪一個 constructor，由引數的個數和型別決定（多載）。','只宣告沒有 new（<code>Dog d;</code>）不會建立物件；型別是物件的 instance variable 預設是 <code>null</code>。','變數之間用 <code>=</code> 只會複製參考，不會複製物件。'],
en:['Creating an object takes three steps: declare a variable (<code>Dog d</code>), use <code>new</code> to build the object and run the constructor, and store the reference in the variable.','Which constructor runs is decided by the number and types of the arguments (overloading).','Declaring without new (<code>Dog d;</code>) creates no object; an instance variable of an object type defaults to <code>null</code>.','Using <code>=</code> between variables copies the reference, not the object.']},
chk:{q:{zh:'這段程式總共建立了幾個 Dog 物件？',en:'How many Dog objects does this code create?'},code:`Dog a = new Dog("Lucky");
Dog b = a;
Dog c = new Dog("Lucky");
Dog d;`,o:['1','2','3','4'],a:1,
why:{zh:'只有 new 會建立物件，這段有兩個 new。b = a 只是讓 b 指向同一個物件；d 只宣告，沒有指向任何物件。',en:'Only new creates objects, and there are two news here. b = a just makes b refer to the same object; d is only declared and refers to nothing.'}}},

'1.14':{pts:{zh:['實例方法用 <code>物件變數.方法名稱()</code> 呼叫；<code>類別名稱.方法()</code> 是 static 方法的寫法。','同一個物件連續呼叫方法，後一次看到的是前一次改過的狀態。','回傳物件的方法可以串接：<code>s.substring(1).toUpperCase()</code>。','變數是 <code>null</code> 時呼叫任何實例方法都會丟出 NullPointerException，可以先檢查 <code>x != null</code>。'],
en:['Instance methods are called as <code>objectVariable.methodName()</code>; <code>ClassName.method()</code> is for static methods.','When you call methods on the same object one after another, each call sees the changes made by the previous ones.','Methods that return objects can be chained: <code>s.substring(1).toUpperCase()</code>.','Calling any instance method on <code>null</code> throws a NullPointerException; check <code>x != null</code> first.']},
chk:{q:{zh:'執行這段程式會發生什麼？',en:'What happens when this runs?'},code:`String s = null;
System.out.println(s.length());`,o:['0','null','NullPointerException',CE],a:2,
why:{zh:'String 變數可以存 null，所以能編譯；執行到 s.length() 時 s 沒有指向任何物件，丟出 NullPointerException。',en:'A String variable may hold null, so this compiles. When s.length() runs, s refers to no object, so a NullPointerException is thrown.'}}},

'1.15':{pts:{zh:['考試附表裡的 String 方法：<code>length()</code>、<code>substring(a, b)</code>、<code>substring(a)</code>、<code>indexOf(str)</code>、<code>equals(other)</code>、<code>compareTo(other)</code>。','<code>indexOf</code> 找不到回傳 -1；<code>substring(a)</code> 從 a 取到最後。','<code>substring(a, b)</code> 需要 0 ≤ a ≤ b ≤ length()，所以 <code>s.substring(s.length())</code> 是空字串，不是錯誤。','<code>compareTo</code> 依字典順序：負數代表在前面、0 代表相同、正數代表在後面；大寫字母排在小寫前面。'],
en:['String methods on the Quick Reference: <code>length()</code>, <code>substring(a, b)</code>, <code>substring(a)</code>, <code>indexOf(str)</code>, <code>equals(other)</code> and <code>compareTo(other)</code>.','<code>indexOf</code> returns -1 if not found; <code>substring(a)</code> runs from a to the end.','<code>substring(a, b)</code> needs 0 ≤ a ≤ b ≤ length(), so <code>s.substring(s.length())</code> is the empty string, not an error.','<code>compareTo</code> uses dictionary order: negative means before, 0 means equal, positive means after. Capital letters come before lowercase.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`String s = "banana";
System.out.println(s.indexOf("an") + s.substring(4).length());`,o:['3','1na','12','5'],a:0,
why:{zh:'indexOf 回傳第一次出現的位置 1；substring(4) 是 "na"，長度 2。兩個都是 int，所以相加得 3。',en:'indexOf returns the first position, 1; substring(4) is "na", whose length is 2. Both are ints, so they add up to 3.'}}},

/* ================= Unit 2 ================= */
'2.1':{pts:{zh:['循序、選擇、重複三種結構可以互相組合、巢狀，任何演算法都能用它們寫出來。','同一個問題可以有不同的演算法，結果一樣，但步驟數可能差很多。','寫 FRQ 前先用幾句話寫出步驟（虛擬碼），再翻成 Java。','用小例子手動跑一次，特別檢查邊界情況：空的、只有一個、全部符合、全部不符合。'],
en:['Sequence, selection and iteration can be combined and nested; every algorithm can be written with them.','The same problem can have different algorithms that give the same result in very different numbers of steps.','Before writing an FRQ answer, write the steps in a few lines of pseudocode, then turn them into Java.','Run a small example by hand, especially the edge cases: empty, one element, all matching, none matching.']},
chk:{q:{zh:'「讀取 10 個分數，算出及格的人數」需要用到哪些結構？',en:'“Read 10 scores and count how many pass” needs which structures?'},o:[{zh:'只有循序',en:'Sequence only'},{zh:'循序和選擇',en:'Sequence and selection'},{zh:'循序和重複',en:'Sequence and iteration'},{zh:'循序、選擇、重複都要',en:'Sequence, selection and iteration'}],a:3,
why:{zh:'讀 10 個分數要重複；判斷是否及格要選擇；設定計數器和印出結果是循序。',en:'Reading 10 scores needs iteration, checking whether each passes needs selection, and setting up the counter and printing the result are sequence.'}}},

'2.2':{pts:{zh:['<code>==</code> 比較基本型別的值。比較 double 時因為捨入誤差，最好用 <code>Math.abs(a - b) &lt; 0.0001</code> 這類寫法。','比較物件內容用 <code>equals</code>；<code>==</code> 只在兩個變數指向同一個物件時才是 true。','比較的結果可以直接存進 boolean：<code>boolean pass = score &gt;= 60;</code>','不用寫 <code>if (done == true)</code>，直接寫 <code>if (done)</code>。'],
en:['<code>==</code> compares primitive values. Because of round-off, doubles are better compared with something like <code>Math.abs(a - b) &lt; 0.0001</code>.','Use <code>equals</code> to compare object contents; <code>==</code> is true only when both variables refer to the same object.','A comparison can be stored directly in a boolean: <code>boolean pass = score &gt;= 60;</code>','Instead of <code>if (done == true)</code>, just write <code>if (done)</code>.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int a = 5;
double b = 5.0;
System.out.println(a == b);`,o:['true','false',CE,'5.0'],a:0,
why:{zh:'int 和 double 比較時，a 會先自動轉成 5.0，所以相等。',en:'When an int is compared with a double, a is first converted to 5.0, so they are equal.'}}},

'2.3':{pts:{zh:['if 的條件一定要是 boolean，而且要放在小括號裡。','if 後面多一個分號（<code>if (x &gt; 0);</code>）代表空的敘述，後面的區塊一定會執行。','沒有大括號時只有下一行屬於 if，縮排不算數。','回傳 boolean 的方法可以直接回傳條件，不用 if-else：<code>return x &gt; 0;</code>'],
en:['An if condition must be a boolean and must be in parentheses.','A stray semicolon after if (<code>if (x &gt; 0);</code>) is an empty statement, so the block after it always runs.','Without braces only the next statement belongs to the if; indentation does not count.','A method returning a boolean can return the condition directly instead of using if-else: <code>return x &gt; 0;</code>']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int x = -3;
if (x > 0);
{
    x = 10;
}
System.out.println(x);`,o:['-3','10',CE,'0'],a:1,
why:{zh:'if 後面的分號是一個空敘述，if 到這裡就結束了。下面的大括號區塊和 if 無關，一定會執行。',en:'The semicolon after the if is an empty statement, which ends the if. The block in braces has nothing to do with the if and always runs.'}}},

'2.4':{pts:{zh:['else if 的條件要由嚴格到寬鬆排列，例如先判斷 &gt;= 90 再判斷 &gt;= 80；順序反過來，結果就會錯。','最後的 else 處理「以上皆非」，可以省略。','沒有 else 時，巢狀 if 可以改寫成 &amp;&amp;：<code>if (a) { if (b) … }</code> 等於 <code>if (a &amp;&amp; b) …</code>','追蹤時找出第一個成立的條件，後面的 else if 直接跳過。'],
en:['Order else-if conditions from strictest to loosest, e.g. test &gt;= 90 before &gt;= 80; in the wrong order the result is wrong.','A final else handles “none of the above” and can be left out.','With no else, nested ifs can be rewritten with &amp;&amp;: <code>if (a) { if (b) … }</code> is the same as <code>if (a &amp;&amp; b) …</code>','When tracing, find the first condition that is true and skip every later else if.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int score = 85;
if (score >= 60) System.out.print("D");
else if (score >= 80) System.out.print("B");
if (score >= 70) System.out.print("C");`,o:['D','DB','DC','DBC'],a:2,
why:{zh:'第一個 if 成立印 D，所以它的 else if 不會檢查。第三行是另一個獨立的 if，會再檢查一次，85 >= 70，印 C。',en:'The first if is true and prints D, so its else if is skipped. The third line is a separate if, checked on its own: 85 >= 70, so it prints C.'}}},

'2.5':{pts:{zh:['優先順序：<code>!</code> 最高，然後是比較運算（&lt; == 等），然後 &amp;&amp;，最後 ||。','範圍判斷要寫成兩個條件：<code>x &gt;= 1 &amp;&amp; x &lt;= 10</code>。寫 <code>1 &lt;= x &lt;= 10</code> 會編譯錯誤。','短路求值常用來保護：<code>if (s != null &amp;&amp; s.length() &gt; 0)</code>，兩邊順序反過來就可能 NullPointerException。','<code>a || b &amp;&amp; c</code> 等於 <code>a || (b &amp;&amp; c)</code>。'],
en:['Precedence: <code>!</code> first, then comparisons (&lt;, == and so on), then &amp;&amp;, then ||.','A range check needs two conditions: <code>x &gt;= 1 &amp;&amp; x &lt;= 10</code>. Writing <code>1 &lt;= x &lt;= 10</code> does not compile.','Short-circuiting is often used as a guard: <code>if (s != null &amp;&amp; s.length() &gt; 0)</code>. Swap the two sides and you risk a NullPointerException.','<code>a || b &amp;&amp; c</code> means <code>a || (b &amp;&amp; c)</code>.']},
chk:{q:{zh:'a 是 true，b 和 c 是 false。下面運算式的值是？',en:'a is true; b and c are false. What is the value?'},code:'!a || b && c || a && !c',o:['true','false',CE,{zh:'無法判斷',en:'Cannot be determined'}],a:0,
why:{zh:'先算 &&：b && c 是 false，a && !c 是 true。再算 ||：false || false || true 是 true。',en:'&& comes first: b && c is false and a && !c is true. Then ||: false || false || true is true.'}}},

'2.6':{pts:{zh:['De Morgan：<code>!(a &amp;&amp; b)</code> 等於 <code>!a || !b</code>；<code>!(a || b)</code> 等於 <code>!a &amp;&amp; !b</code>。口訣：每一項加 !，&amp;&amp; 和 || 互換。','比較運算取反：<code>!(x &gt; 5)</code> 是 <code>x &lt;= 5</code>，不是 <code>x &lt; 5</code>。','用真值表驗證：兩個 boolean 只有 4 種組合，全部試一次就知道是否等價。','物件：<code>a == b</code> 是 true 時，<code>a.equals(b)</code> 通常也是 true；反過來不一定。'],
en:['De Morgan: <code>!(a &amp;&amp; b)</code> equals <code>!a || !b</code>, and <code>!(a || b)</code> equals <code>!a &amp;&amp; !b</code>. Negate each part and swap &amp;&amp; with ||.','Negating a comparison: <code>!(x &gt; 5)</code> is <code>x &lt;= 5</code>, not <code>x &lt; 5</code>.','Check with a truth table: two booleans have only 4 combinations, so try them all.','For objects, if <code>a == b</code> is true then <code>a.equals(b)</code> is normally true too; the reverse need not hold.']},
chk:{q:{zh:'哪一個和 !(x > 3 || y <= 2) 等價？',en:'Which is equivalent to !(x > 3 || y <= 2)?'},o:['x <= 3 || y > 2','x <= 3 && y > 2','x < 3 && y > 2','x > 3 && y <= 2'],a:1,
why:{zh:'De Morgan：|| 變成 &&，每一項取反。!(x > 3) 是 x <= 3，!(y <= 2) 是 y > 2。',en:'By De Morgan, || becomes && and each part is negated: !(x > 3) is x <= 3 and !(y <= 2) is y > 2.'}}},

'2.7':{pts:{zh:['while 適合「不知道要跑幾次」的情況，例如讀到某個值才停，或一直除以 10 直到變成 0。','迴圈裡一定要有讓條件最後變成 false 的更新，否則就是無窮迴圈。','迴圈結束時條件一定是 false，可以用這一點推出迴圈變數最後的值。','寫完後用最小的輸入（0、1）手動跑一次，檢查會不會多一圈或少一圈（off-by-one）。'],
en:['while suits loops where you do not know the count in advance, such as reading until a certain value or dividing by 10 until reaching 0.','The loop must update something that eventually makes the condition false, or it never ends.','When the loop ends the condition is false; use this to work out the final value of the loop variable.','Run the smallest inputs (0, 1) by hand to catch going one time too many or too few (off-by-one).']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int n = 1234;
int count = 0;
while (n > 0) {
    n /= 10;
    count++;
}
System.out.println(count);`,o:['3','4','5','1234'],a:1,
why:{zh:'n 依序是 1234 → 123 → 12 → 1 → 0，除了 4 次之後 n 是 0，條件不成立。這是計算位數的標準寫法。',en:'n goes 1234 → 123 → 12 → 1 → 0; after 4 divisions n is 0 and the condition fails. This is the standard way to count digits.'}}},

'2.8':{pts:{zh:['<code>for (int i = 0; i &lt; n; i++)</code> 跑 n 次；<code>for (int i = 1; i &lt;= n; i++)</code> 也是 n 次。','從 a 到 b（包含兩端），每次加 1，總共 b − a + 1 次。','更新不一定是 i++，也可以是 <code>i += 2</code>、<code>i--</code>、<code>i *= 2</code>。','在迴圈主體裡改變 i 會讓次數很難預測，考題會故意這樣出。'],
en:['<code>for (int i = 0; i &lt; n; i++)</code> runs n times, and so does <code>for (int i = 1; i &lt;= n; i++)</code>.','From a to b inclusive, stepping by 1, is b − a + 1 times.','The update need not be i++: it can be <code>i += 2</code>, <code>i--</code> or <code>i *= 2</code>.','Changing i inside the loop body makes the count hard to predict, and exam questions do this on purpose.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int sum = 0;
for (int i = 10; i > 0; i -= 3) {
    sum += i;
}
System.out.println(sum);`,o:['22','21','18','30'],a:0,
why:{zh:'i 依序是 10、7、4、1，下一個是 -2 不大於 0 就停。10 + 7 + 4 + 1 = 22。',en:'i takes 10, 7, 4 and 1; the next value, -2, is not greater than 0, so the loop stops. 10 + 7 + 4 + 1 = 22.'}}},

'2.9':{pts:{zh:['加總從 0 開始，乘積從 1 開始。','平均：先確定個數不是 0，再用 <code>(double) sum / count</code>。','「是否全部符合」先假設 true，遇到不符合就改成 false（或直接 return false）；「至少一個」正好相反。','取出每個位數：<code>n % 10</code> 取個位，<code>n / 10</code> 去掉個位，搭配 <code>while (n &gt; 0)</code>。'],
en:['A sum starts at 0; a product starts at 1.','For an average, make sure the count is not 0, then use <code>(double) sum / count</code>.','For “do all match”, start with true and switch to false (or return false) on the first failure; “does any match” is the reverse.','To take a number apart: <code>n % 10</code> is the last digit and <code>n / 10</code> drops it; loop with <code>while (n &gt; 0)</code>.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int n = 507;
int s = 0;
while (n > 0) {
    s += n % 10;
    n /= 10;
}
System.out.println(s);`,o:['12','507','7','57'],a:0,
why:{zh:'依序取出個位數 7、0、5，加起來是 12。這是「位數和」的標準寫法。',en:'The digits come out as 7, 0 and 5, which add up to 12. This is the standard digit-sum pattern.'}}},

'2.10':{pts:{zh:['取第 i 個字元：<code>s.substring(i, i + 1)</code>，得到長度 1 的 String。','反轉字串：每次把新字元接在前面，<code>rev = ch + rev;</code>','找長度 k 的子字串時，起點從 0 到 <code>s.length() - k</code>（包含）。','比較字元也要用 equals：<code>s.substring(i, i + 1).equals("a")</code>。'],
en:['The character at i: <code>s.substring(i, i + 1)</code>, a String of length 1.','To reverse a string, put each new character in front: <code>rev = ch + rev;</code>','When looking for substrings of length k, start positions run from 0 to <code>s.length() - k</code> inclusive.','Compare characters with equals too: <code>s.substring(i, i + 1).equals("a")</code>.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`String s = "banana";
int c = 0;
for (int i = 0; i < s.length() - 1; i++) {
    if (s.substring(i, i + 2).equals("an")) {
        c++;
    }
}
System.out.println(c);`,o:['1','2','3','StringIndexOutOfBoundsException'],a:1,
why:{zh:'起點 i 從 0 到 4，"an" 出現在 1 和 3。i < s.length() - 1 讓最後一個起點是 4，substring(4, 6) 剛好不會超出範圍。',en:'Start positions run from 0 to 4, and "an" appears at 1 and 3. The condition i < s.length() - 1 makes the last start 4, so substring(4, 6) stays in bounds.'}}},

'2.11':{pts:{zh:['外圈 m 次、內圈固定 n 次時，內圈主體總共執行 m × n 次。','內圈範圍和外圈變數有關（例如 j 從 i 開始）時，把每一圈的次數列出來再相加。','印圖形時，內圈印一列裡的每個字，<code>println</code> 放在內圈外面負責換行。','內外圈的變數名稱要不同，通常用 i 和 j，或 r 和 c。'],
en:['With m outer iterations and a fixed n inner iterations, the inner body runs m × n times.','When the inner range depends on the outer variable (e.g. j starts at i), list the count for each outer pass and add them up.','When printing a pattern, the inner loop prints each character of a row and a <code>println</code> after the inner loop ends the line.','Use different names for the two loop variables, usually i and j, or r and c.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int c = 0;
for (int i = 0; i < 4; i++) {
    for (int j = i; j < 4; j++) {
        c++;
    }
}
System.out.println(c);`,o:['16','10','6','4'],a:1,
why:{zh:'i = 0 時內圈跑 4 次，i = 1 跑 3 次，i = 2 跑 2 次，i = 3 跑 1 次，總共 4 + 3 + 2 + 1 = 10。',en:'The inner loop runs 4 times when i = 0, 3 when i = 1, 2 when i = 2 and 1 when i = 3: 4 + 3 + 2 + 1 = 10.'}}},

'2.12':{pts:{zh:['數敘述的執行次數：單層迴圈 n 次；兩層各 n 次是 n × n；內圈從 i 開始大約是 n × n ÷ 2。','每次把 n 減半的迴圈（<code>n /= 2</code>）次數非常少：n 是 1000 時大約 10 次。','比較兩個演算法時，執行次數少的比較有效率，資料越多差距越明顯。','看清楚題目問的是「條件檢查幾次」還是「主體執行幾次」：條件會比主體多檢查一次。'],
en:['Count how many times a statement runs: n for a single loop, n × n for two nested loops of n, about n × n ÷ 2 when the inner loop starts at i.','A loop that halves n each time (<code>n /= 2</code>) runs very few times: about 10 when n is 1000.','The algorithm with fewer steps is more efficient, and the gap grows with more data.','Read carefully whether the question asks how often the condition is checked or how often the body runs: the condition is checked one extra time.']},
chk:{q:{zh:'會印出什麼？',en:'What is printed?'},code:`int c = 0;
for (int k = 64; k > 1; k /= 2) {
    c++;
}
System.out.println(c);`,o:['6','7','32','64'],a:0,
why:{zh:'k 依序是 64、32、16、8、4、2，共 6 次；下一個是 1，不大於 1 就停。',en:'k takes 64, 32, 16, 8, 4 and 2: 6 times. The next value is 1, which is not greater than 1, so the loop stops.'}}}
};
for(const u of window.AP_UNITS)for(const l of u.lessons)if(M[l.n])Object.assign(l,M[l.n]);
})();
