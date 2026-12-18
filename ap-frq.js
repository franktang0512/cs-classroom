/* AP CSA FRQ 題庫：四種題型各三題（原創練習題，不是歷屆考題）
   每題：id、q（考試第幾題的題型 1–4）、pts 配分、t 標題、spec 題目說明、given 題目給的程式碼、spec2 各小題說明
   rub 評分表（每項 1 分）、ans 參考答案、starter 作答區的起始內容
   tpl 測試程式：/*ANSWER*\/ 會換成學生的答案，main 每印一行就是一個測試；預期結果是把 ans 放進去執行得到的 */
(function(){
const A='/*ANSWER*/';
window.AP_FRQ_TYPES=[
{q:1,t:{zh:'第 1 題：方法與控制結構',en:'Question 1: Methods and Control Structures'},d:{zh:'在給定的類別裡寫一到兩個方法，用到運算式、if、迴圈，常常要呼叫題目提供的方法，也常有字串處理。',en:'Write one or two methods in a given class using expressions, conditionals and loops, often calling methods the question provides, and often working with strings.'}},
{q:2,t:{zh:'第 2 題：類別設計',en:'Question 2: Class Design'},d:{zh:'從頭寫一個完整的類別：private instance variables、constructor、各個方法。',en:'Write a complete class from scratch: private instance variables, a constructor and the methods.'}},
{q:3,t:{zh:'第 3 題：用 ArrayList 分析資料',en:'Question 3: Data Analysis with ArrayList'},d:{zh:'走訪 ArrayList（裡面常常是物件），篩選、計算、新增或刪除元素。',en:'Traverse an ArrayList, often of objects, to filter, compute, add or remove elements.'}},
{q:4,t:{zh:'第 4 題：二維陣列',en:'Question 4: 2D Array'},d:{zh:'走訪二維陣列：某一列、某一行、整個陣列，或建立新的二維陣列。',en:'Traverse a 2D array by row, by column or as a whole, or build a new 2D array.'}}];

window.AP_FRQ=[
/* ============ Q1 方法與控制結構 ============ */
{id:'bus',q:1,pts:7,t:{zh:'BusStop：下一班車',en:'BusStop: the next bus'},
spec:{zh:`<p><code>BusStop</code> 類別記錄一個公車站今天每一班車的發車時間。時間用「午夜後經過的分鐘數」表示，例如 7:15 是 435。發車時間由小到大排列。</p>`,
en:`<p>The <code>BusStop</code> class records the departure times of every bus at one stop today. A time is given in minutes after midnight, so 7:15 is 435. The departure times are in increasing order.</p>`},
given:`public class BusStop
{
    /** Returns the number of departures today. */
    public int numDepartures()
    { /* implementation not shown */ }

    /** Returns the departure time at index i.
     *  Precondition: 0 <= i < numDepartures()
     */
    public int getDeparture(int i)
    { /* implementation not shown */ }

    /** Part (a) */
    public int nextBus(int time)
    { /* to be implemented in part (a) */ }

    /** Part (b) */
    public double averageWait(int[] arrivals)
    { /* to be implemented in part (b) */ }

    // There may be instance variables, constructors,
    // and methods that are not shown.
}`,
spec2:{zh:`<h3>(a) nextBus（3 分）</h3><p>回傳「在 <code>time</code> 當下或之後」最早的一班發車時間；如果之後已經沒有車，回傳 <code>-1</code>。</p>
<p>例如發車時間是 <code>420, 435, 450, 480, 540</code>：<code>nextBus(400)</code> 回傳 420，<code>nextBus(435)</code> 回傳 435，<code>nextBus(436)</code> 回傳 450，<code>nextBus(541)</code> 回傳 -1。</p>
<h3>(b) averageWait（4 分）</h3><p>陣列 <code>arrivals</code> 是每位乘客到站的時間。每位乘客搭他到站後的下一班車，等待時間是「那班車的發車時間 − 到站時間」。回傳<b>搭得到車</b>的乘客的平均等待時間；搭不到車的乘客不算。如果沒有任何人搭得到車，回傳 <code>0.0</code>。</p>
<p>你必須呼叫 (a) 的 <code>nextBus</code>，假設它是正確的。用上面的發車時間，<code>averageWait({430, 450, 500})</code> 的等待時間是 5、0、40，回傳 15.0。</p>`,
en:`<h3>(a) nextBus (3 points)</h3><p>Return the earliest departure time at or after <code>time</code>, or <code>-1</code> if there are no more buses.</p>
<p>For example, with departures <code>420, 435, 450, 480, 540</code>: <code>nextBus(400)</code> returns 420, <code>nextBus(435)</code> returns 435, <code>nextBus(436)</code> returns 450, and <code>nextBus(541)</code> returns -1.</p>
<h3>(b) averageWait (4 points)</h3><p>The array <code>arrivals</code> holds the time each passenger arrives at the stop. Each passenger takes the next bus after arriving, and waits (departure time − arrival time). Return the average wait of the passengers who <b>can</b> catch a bus; passengers who cannot are ignored. If nobody can catch a bus, return <code>0.0</code>.</p>
<p>You must call <code>nextBus</code> from part (a); assume it works. With the departures above, <code>averageWait({430, 450, 500})</code> has waits 5, 0 and 40 and returns 15.0.</p>`},
rub:{zh:['(a) 用 numDepartures() 和 getDeparture(i) 走訪所有發車時間，不超出範圍','(a) 用 >= 和 time 比較，回傳第一個符合的發車時間','(a) 全部看完都沒有符合才回傳 -1（不是在迴圈裡第一個不符合就回傳）','(b) 走訪 arrivals 的每個元素，並呼叫 nextBus','(b) 排除 nextBus 回傳 -1 的乘客','(b) 正確累加等待時間和人數','(b) 用 double 除法回傳平均；沒有人搭得到車時回傳 0.0'],
en:['(a) Traverses all departures with numDepartures() and getDeparture(i), without going out of bounds','(a) Compares with time using >= and returns the first match','(a) Returns -1 only after checking every departure (not on the first non-match inside the loop)','(b) Traverses every element of arrivals and calls nextBus','(b) Excludes passengers for whom nextBus returns -1','(b) Accumulates the total wait and the number of passengers correctly','(b) Returns the average using double division, and 0.0 when nobody can catch a bus']},
starter:`// (a)
public int nextBus(int time) {

}

// (b)
public double averageWait(int[] arrivals) {

}`,
ans:`public int nextBus(int time) {
    for (int i = 0; i < numDepartures(); i++) {
        if (getDeparture(i) >= time) {
            return getDeparture(i);
        }
    }
    return -1;
}

public double averageWait(int[] arrivals) {
    int total = 0;
    int count = 0;
    for (int a : arrivals) {
        int bus = nextBus(a);
        if (bus != -1) {
            total += bus - a;
            count++;
        }
    }
    if (count == 0) {
        return 0.0;
    }
    return (double) total / count;
}`,
tpl:`class BusStop {
    private int[] times;
    public BusStop(int[] t) { times = t; }
    public int numDepartures() { return times.length; }
    public int getDeparture(int i) { return times[i]; }
${A}
}

public class Main {
    public static void main(String[] args) {
        BusStop s = new BusStop(new int[] {420, 435, 450, 480, 540});
        System.out.println("nextBus(400) = " + s.nextBus(400));
        System.out.println("nextBus(435) = " + s.nextBus(435));
        System.out.println("nextBus(436) = " + s.nextBus(436));
        System.out.println("nextBus(541) = " + s.nextBus(541));
        System.out.println("averageWait({430, 450, 500}) = " + s.averageWait(new int[] {430, 450, 500}));
        System.out.println("averageWait({530, 600}) = " + s.averageWait(new int[] {530, 600}));
        System.out.println("averageWait({700}) = " + s.averageWait(new int[] {700}));
        System.out.println("averageWait({421, 421}) = " + s.averageWait(new int[] {421, 421}));
    }
}`},

{id:'pw',q:1,pts:7,t:{zh:'TextTools：密碼與遮罩',en:'TextTools: passwords and masking'},
spec:{zh:`<p><code>TextTools</code> 類別有兩個 static 方法要你完成，還有一個已經寫好的 <code>isDigit</code> 可以使用。</p>`,
en:`<p>You will complete two static methods in the <code>TextTools</code> class. The method <code>isDigit</code> is already written and you may use it.</p>`},
given:`public class TextTools
{
    /** Returns true if ch is one of "0" to "9".
     *  Precondition: ch.length() == 1
     */
    public static boolean isDigit(String ch)
    { /* implementation not shown */ }

    /** Part (a) */
    public static boolean isValid(String pw)
    { /* to be implemented in part (a) */ }

    /** Part (b) */
    public static String mask(String s, int n)
    { /* to be implemented in part (b) */ }
}`,
spec2:{zh:`<h3>(a) isValid（4 分）</h3><p>密碼要同時符合下面三個條件才回傳 <code>true</code>：</p><ul><li>長度至少 8</li><li>至少有一個數字字元（用 <code>isDigit</code> 判斷）</li><li>不包含小寫的 <code>"password"</code>（大小寫不同就不算包含）</li></ul>
<pre>isValid("abc12345")    // true
isValid("abcdefgh")    // false，沒有數字
isValid("abc1")        // false，太短
isValid("mypassword1") // false，包含 "password"
isValid("Password12")  // true，"Password" 的 P 是大寫</pre>
<h3>(b) mask（3 分）</h3><p>回傳一個新字串：只保留 <code>s</code> 的最後 <code>n</code> 個字元，前面每個字元都換成 <code>"*"</code>。如果 <code>n</code> 大於或等於 <code>s</code> 的長度，直接回傳 <code>s</code>。前置條件：<code>n &gt;= 0</code>。</p>
<pre>mask("0912345678", 3)  // "*******678"
mask("abc", 5)         // "abc"
mask("abc", 0)         // "***"</pre>`,
en:`<h3>(a) isValid (4 points)</h3><p>Return <code>true</code> only if the password meets all three conditions:</p><ul><li>its length is at least 8</li><li>it contains at least one digit (use <code>isDigit</code>)</li><li>it does not contain lowercase <code>"password"</code> (a different case does not count)</li></ul>
<pre>isValid("abc12345")    // true
isValid("abcdefgh")    // false, no digit
isValid("abc1")        // false, too short
isValid("mypassword1") // false, contains "password"
isValid("Password12")  // true, the P is uppercase</pre>
<h3>(b) mask (3 points)</h3><p>Return a new string that keeps only the last <code>n</code> characters of <code>s</code> and replaces every earlier character with <code>"*"</code>. If <code>n</code> is at least the length of <code>s</code>, return <code>s</code> unchanged. Precondition: <code>n &gt;= 0</code>.</p>
<pre>mask("0912345678", 3)  // "*******678"
mask("abc", 5)         // "abc"
mask("abc", 0)         // "***"</pre>`},
rub:{zh:['(a) 檢查長度至少 8','(a) 用 substring(i, i + 1) 逐一取出字元，並呼叫 isDigit','(a) 用 indexOf 或 contains 檢查是否包含 "password"','(a) 三個條件都成立才回傳 true，其他情況回傳 false','(b) n >= s.length() 時回傳 s','(b) 產生正確數量（s.length() − n 個）的 *','(b) 接上 s 的最後 n 個字元並回傳'],
en:['(a) Checks that the length is at least 8','(a) Takes each character with substring(i, i + 1) and calls isDigit','(a) Checks for "password" with indexOf or contains','(a) Returns true only when all three conditions hold, false otherwise','(b) Returns s when n >= s.length()','(b) Builds the correct number of * (s.length() − n)','(b) Appends the last n characters of s and returns the result']},
starter:`// (a)
public static boolean isValid(String pw) {

}

// (b)
public static String mask(String s, int n) {

}`,
ans:`public static boolean isValid(String pw) {
    if (pw.length() < 8) {
        return false;
    }
    if (pw.indexOf("password") >= 0) {
        return false;
    }
    for (int i = 0; i < pw.length(); i++) {
        if (isDigit(pw.substring(i, i + 1))) {
            return true;
        }
    }
    return false;
}

public static String mask(String s, int n) {
    if (n >= s.length()) {
        return s;
    }
    String result = "";
    for (int i = 0; i < s.length() - n; i++) {
        result += "*";
    }
    return result + s.substring(s.length() - n);
}`,
tpl:`class TextTools {
    public static boolean isDigit(String ch) {
        return "0123456789".indexOf(ch) >= 0;
    }
${A}
}

public class Main {
    public static void main(String[] args) {
        System.out.println("isValid(\\"abc12345\\") = " + TextTools.isValid("abc12345"));
        System.out.println("isValid(\\"abcdefgh\\") = " + TextTools.isValid("abcdefgh"));
        System.out.println("isValid(\\"abc1\\") = " + TextTools.isValid("abc1"));
        System.out.println("isValid(\\"mypassword1\\") = " + TextTools.isValid("mypassword1"));
        System.out.println("isValid(\\"Password12\\") = " + TextTools.isValid("Password12"));
        System.out.println("isValid(\\"1234567\\") = " + TextTools.isValid("1234567"));
        System.out.println("mask(\\"0912345678\\", 3) = " + TextTools.mask("0912345678", 3));
        System.out.println("mask(\\"abc\\", 5) = " + TextTools.mask("abc", 5));
        System.out.println("mask(\\"abc\\", 3) = " + TextTools.mask("abc", 3));
        System.out.println("mask(\\"abc\\", 0) = " + TextTools.mask("abc", 0));
    }
}`},

{id:'spin',q:1,pts:7,t:{zh:'SpinGame：轉盤遊戲',en:'SpinGame: the spinner game'},
spec:{zh:`<p>轉盤遊戲用一個 <code>Spinner</code> 物件，每呼叫一次 <code>spin()</code> 就轉一次，回傳轉到的數字。<code>SpinGame</code> 類別有一個 instance variable 指向這個轉盤。</p>`,
en:`<p>The game uses a <code>Spinner</code> object; each call to <code>spin()</code> spins it once and returns the number it lands on. The <code>SpinGame</code> class has an instance variable that refers to the spinner.</p>`},
given:`public class Spinner
{
    /** Spins once and returns the result, from 1 to 6. */
    public int spin()
    { /* implementation not shown */ }
}

public class SpinGame
{
    private Spinner sp;

    public SpinGame(Spinner s)
    { sp = s; }

    /** Part (a) */
    public int spinsUntilRepeat()
    { /* to be implemented in part (a) */ }

    /** Part (b) */
    public int playRound(int target)
    { /* to be implemented in part (b) */ }
}`,
spec2:{zh:`<h3>(a) spinsUntilRepeat（3 分）</h3><p>一直轉，直到<b>連續兩次</b>轉到同一個數字為止，回傳總共轉了幾次。</p><p>例如轉出的順序是 3, 1, 4, 4, …，回傳 4。轉出 2, 2 就回傳 2。</p>
<h3>(b) playRound（4 分）</h3><p>一回合最多轉 5 次。第 k 次轉到 <code>target</code> 就停下來，得到 <code>6 − k</code> 分（第 1 次轉到得 5 分，第 5 次轉到得 1 分）。5 次都沒轉到得 0 分。回傳得分。</p><p>例如轉出的順序是 1, 4, …，<code>playRound(4)</code> 回傳 4。注意：每次轉盤只能呼叫一次 <code>spin()</code>。</p>`,
en:`<h3>(a) spinsUntilRepeat (3 points)</h3><p>Keep spinning until the <b>same number comes up twice in a row</b>, and return the total number of spins.</p><p>For example, if the spins are 3, 1, 4, 4, …, return 4. If they are 2, 2, return 2.</p>
<h3>(b) playRound (4 points)</h3><p>A round has at most 5 spins. If spin number k lands on <code>target</code>, stop and score <code>6 − k</code> points (5 points on the first spin, 1 point on the fifth). If none of the 5 spins hit the target, score 0. Return the score.</p><p>For example, if the spins are 1, 4, …, <code>playRound(4)</code> returns 4. Note: each spin must call <code>spin()</code> exactly once.</p>`},
rub:{zh:['(a) 呼叫 spin()，並把前一次的結果存起來','(a) 比較相鄰的兩次結果，相同時停止','(a) 回傳正確的次數（包含最後一次）','(b) 最多轉 5 次，不會多轉','(b) 每一輪只呼叫一次 spin()，把結果存進變數再比較','(b) 轉到 target 時回傳 6 − 次數','(b) 5 次都沒轉到時回傳 0'],
en:['(a) Calls spin() and stores the previous result','(a) Compares consecutive results and stops when they match','(a) Returns the correct count, including the last spin','(b) Spins at most 5 times','(b) Calls spin() once per turn, storing the result before comparing','(b) Returns 6 − (number of spins) when the target comes up','(b) Returns 0 if none of the 5 spins hit the target']},
starter:`// (a)
public int spinsUntilRepeat() {

}

// (b)
public int playRound(int target) {

}`,
ans:`public int spinsUntilRepeat() {
    int prev = sp.spin();
    int count = 1;
    while (true) {
        int cur = sp.spin();
        count++;
        if (cur == prev) {
            return count;
        }
        prev = cur;
    }
}

public int playRound(int target) {
    for (int k = 1; k <= 5; k++) {
        if (sp.spin() == target) {
            return 6 - k;
        }
    }
    return 0;
}`,
tpl:`class Spinner {
    private int[] seq;
    private int pos;
    public Spinner(int[] s) { seq = s; pos = 0; }
    public int spin() {
        int v = seq[pos % seq.length];
        pos++;
        return v;
    }
    public int timesSpun() { return pos; }
}

class SpinGame {
    private Spinner sp;
    public SpinGame(Spinner s) { sp = s; }
${A}
}

public class Main {
    public static void main(String[] args) {
        SpinGame g1 = new SpinGame(new Spinner(new int[] {3, 1, 4, 4, 2}));
        System.out.println("spins 3,1,4,4: spinsUntilRepeat() = " + g1.spinsUntilRepeat());
        SpinGame g2 = new SpinGame(new Spinner(new int[] {2, 2}));
        System.out.println("spins 2,2: spinsUntilRepeat() = " + g2.spinsUntilRepeat());
        Spinner s3 = new Spinner(new int[] {1, 4, 6, 6});
        SpinGame g3 = new SpinGame(s3);
        System.out.println("spins 1,4: playRound(4) = " + g3.playRound(4));
        System.out.println("  spin() was called " + s3.timesSpun() + " times");
        Spinner s4 = new Spinner(new int[] {1, 2, 3, 4, 5, 6});
        SpinGame g4 = new SpinGame(s4);
        System.out.println("spins 1,2,3,4,5,6: playRound(6) = " + g4.playRound(6));
        System.out.println("  spin() was called " + s4.timesSpun() + " times");
        SpinGame g5 = new SpinGame(new Spinner(new int[] {5}));
        System.out.println("spins 5: playRound(5) = " + g5.playRound(5));
    }
}`},

/* ============ Q2 類別設計 ============ */
{id:'card',q:2,pts:7,t:{zh:'TransitCard：儲值卡',en:'TransitCard: a stored-value card'},
spec:{zh:`<p>寫一個完整的 <code>TransitCard</code> 類別，模擬一張搭捷運用的儲值卡。</p>
<ul>
<li><code>TransitCard(int initialBalance)</code>：建立一張卡，餘額是 initialBalance，還沒有搭過車。</li>
<li><code>boolean ride(int fare)</code>：如果餘額 ≥ fare，扣款、記一次搭乘，回傳 <code>true</code>；否則什麼都不改，回傳 <code>false</code>。</li>
<li><code>void topUp(int amount)</code>：餘額加上 amount。</li>
<li><code>int getBalance()</code>：回傳目前的餘額。</li>
<li><code>double averageFare()</code>：回傳<b>成功</b>搭乘的平均車資；從來沒有成功搭乘過就回傳 0.0。</li>
</ul>
<p>範例：</p>`,en:`<p>Write the complete <code>TransitCard</code> class, which models a stored-value card for the metro.</p>
<ul>
<li><code>TransitCard(int initialBalance)</code>: creates a card with the given balance and no rides yet.</li>
<li><code>boolean ride(int fare)</code>: if the balance is at least fare, deducts it, records one ride and returns <code>true</code>; otherwise changes nothing and returns <code>false</code>.</li>
<li><code>void topUp(int amount)</code>: adds amount to the balance.</li>
<li><code>int getBalance()</code>: returns the current balance.</li>
<li><code>double averageFare()</code>: returns the average fare of <b>successful</b> rides, or 0.0 if there have been none.</li>
</ul>
<p>Example:</p>`},
given:{zh:`TransitCard t = new TransitCard(50);
t.ride(20);          // true，餘額 30
t.ride(35);          // false，餘額不足，餘額還是 30
t.topUp(100);        // 餘額 130
t.ride(35);          // true，餘額 95
t.averageFare();     // 27.5  ( (20 + 35) / 2 )`,en:`TransitCard t = new TransitCard(50);
t.ride(20);          // true, balance 30
t.ride(35);          // false, not enough, balance still 30
t.topUp(100);        // balance 130
t.ride(35);          // true, balance 95
t.averageFare();     // 27.5  ( (20 + 35) / 2 )`},
rub:{zh:['instance variables 都宣告為 private，並且足以記錄餘額、搭乘次數、車資總和','constructor 正確設定初始餘額，並把次數和總和初始化為 0','ride 的方法標頭正確（public boolean ride(int fare)），並用 >= 比較餘額和車資','只有成功時才扣款並更新次數和總和，兩種情況都回傳正確的 boolean','topUp 正確增加餘額；getBalance 回傳餘額','averageFare 用 double 除法（不會被整數除法截掉）','averageFare 在沒有搭乘紀錄時回傳 0.0，不會除以零'],
en:['Instance variables are all private and enough to track balance, number of rides and total fares','Constructor sets the initial balance and initialises the count and total to 0','ride has the correct header (public boolean ride(int fare)) and compares with >=','Balance, count and total change only on a successful ride, and both cases return the right boolean','topUp adds to the balance; getBalance returns it','averageFare uses double division (not truncated by integer division)','averageFare returns 0.0 when there are no rides, with no division by zero']},
starter:`public class TransitCard {

}`,
ans:`public class TransitCard {
    private int balance;
    private int rides;
    private int totalFare;

    public TransitCard(int initialBalance) {
        balance = initialBalance;
        rides = 0;
        totalFare = 0;
    }

    public boolean ride(int fare) {
        if (balance >= fare) {
            balance -= fare;
            rides++;
            totalFare += fare;
            return true;
        }
        return false;
    }

    public void topUp(int amount) {
        balance += amount;
    }

    public int getBalance() {
        return balance;
    }

    public double averageFare() {
        if (rides == 0) {
            return 0.0;
        }
        return (double) totalFare / rides;
    }
}`,
tpl:`${A}

class Main {
    public static void main(String[] args) {
        TransitCard t = new TransitCard(50);
        System.out.println("new card: averageFare() = " + t.averageFare());
        System.out.println("ride(20) = " + t.ride(20) + ", balance " + t.getBalance());
        System.out.println("ride(35) = " + t.ride(35) + ", balance " + t.getBalance());
        t.topUp(100);
        System.out.println("topUp(100): balance " + t.getBalance());
        System.out.println("ride(35) = " + t.ride(35) + ", balance " + t.getBalance());
        System.out.println("averageFare() = " + t.averageFare());
        TransitCard u = new TransitCard(30);
        System.out.println("card 30: ride(30) = " + u.ride(30) + ", balance " + u.getBalance());
        System.out.println("card 30: ride(1) = " + u.ride(1) + ", balance " + u.getBalance());
        System.out.println("card 30: averageFare() = " + u.averageFare());
    }
}`},

{id:'meter',q:2,pts:7,t:{zh:'ParkingMeter：停車計時器',en:'ParkingMeter: a parking meter'},
spec:{zh:`<p>寫一個完整的 <code>ParkingMeter</code> 類別。每投一枚硬幣可以停 15 分鐘，但計時器上的時間有上限。</p>
<ul>
<li><code>ParkingMeter(int maxMinutes)</code>：建立計時器，時間上限是 maxMinutes，目前剩 0 分鐘，還沒有投過硬幣。</li>
<li><code>void insertCoins(int coins)</code>：投入 coins 枚硬幣，每枚加 15 分鐘，但剩餘時間不能超過上限。</li>
<li><code>void pass(int minutes)</code>：時間過了 minutes 分鐘，剩餘時間減少，但不會小於 0。</li>
<li><code>int getMinutes()</code>：回傳剩餘的分鐘數。</li>
<li><code>boolean isExpired()</code>：剩餘時間是 0 就回傳 true。</li>
<li><code>int getTotalCoins()</code>：回傳到目前為止投過的硬幣總數。超過上限的硬幣不會退，也要算進去。</li>
</ul>
<p>範例：</p>`,en:`<p>Write the complete <code>ParkingMeter</code> class. Each coin buys 15 minutes, but the time on the meter has a maximum.</p>
<ul>
<li><code>ParkingMeter(int maxMinutes)</code>: creates a meter with the given maximum, 0 minutes remaining, and no coins inserted yet.</li>
<li><code>void insertCoins(int coins)</code>: inserts coins, adding 15 minutes each, but the time remaining cannot go above the maximum.</li>
<li><code>void pass(int minutes)</code>: minutes go by; the time remaining goes down but never below 0.</li>
<li><code>int getMinutes()</code>: returns the minutes remaining.</li>
<li><code>boolean isExpired()</code>: returns true when the time remaining is 0.</li>
<li><code>int getTotalCoins()</code>: returns the total number of coins ever inserted. Coins beyond the maximum are not refunded and still count.</li>
</ul>
<p>Example:</p>`},
given:{zh:`ParkingMeter m = new ParkingMeter(60);
m.isExpired();       // true
m.insertCoins(2);    // 剩 30 分鐘
m.pass(10);          // 剩 20 分鐘
m.insertCoins(4);    // 20 + 60 = 80，超過上限，剩 60 分鐘
m.pass(75);          // 剩 0 分鐘，不會變成 -15
m.isExpired();       // true
m.getTotalCoins();   // 6`,en:`ParkingMeter m = new ParkingMeter(60);
m.isExpired();       // true
m.insertCoins(2);    // 30 minutes left
m.pass(10);          // 20 minutes left
m.insertCoins(4);    // 20 + 60 = 80, over the maximum: 60 left
m.pass(75);          // 0 left, not -15
m.isExpired();       // true
m.getTotalCoins();   // 6`},
rub:{zh:['instance variables 都是 private，足以記錄上限、剩餘時間、硬幣總數','constructor 設定上限，剩餘時間和硬幣數從 0 開始','insertCoins 每枚硬幣加 15 分鐘','insertCoins 加完後剩餘時間不超過上限','pass 減少時間，但不會小於 0','getMinutes 和 isExpired 回傳正確的值','getTotalCoins 回傳所有投過的硬幣（包含超過上限的）'],
en:['Instance variables are all private and track the maximum, the time remaining and the coin total','Constructor sets the maximum and starts the time remaining and coin count at 0','insertCoins adds 15 minutes per coin','After insertCoins the time remaining does not exceed the maximum','pass reduces the time but never below 0','getMinutes and isExpired return the correct values','getTotalCoins counts every coin inserted, including those beyond the maximum']},
starter:`public class ParkingMeter {

}`,
ans:`public class ParkingMeter {
    private int maxMinutes;
    private int minutes;
    private int totalCoins;

    public ParkingMeter(int maxMinutes) {
        this.maxMinutes = maxMinutes;
        minutes = 0;
        totalCoins = 0;
    }

    public void insertCoins(int coins) {
        totalCoins += coins;
        minutes += coins * 15;
        if (minutes > maxMinutes) {
            minutes = maxMinutes;
        }
    }

    public void pass(int m) {
        minutes -= m;
        if (minutes < 0) {
            minutes = 0;
        }
    }

    public int getMinutes() {
        return minutes;
    }

    public boolean isExpired() {
        return minutes == 0;
    }

    public int getTotalCoins() {
        return totalCoins;
    }
}`,
tpl:`${A}

class Main {
    public static void main(String[] args) {
        ParkingMeter m = new ParkingMeter(60);
        System.out.println("new meter: isExpired() = " + m.isExpired() + ", minutes " + m.getMinutes());
        m.insertCoins(2);
        System.out.println("insertCoins(2): minutes " + m.getMinutes());
        m.pass(10);
        System.out.println("pass(10): minutes " + m.getMinutes() + ", isExpired() = " + m.isExpired());
        m.insertCoins(4);
        System.out.println("insertCoins(4): minutes " + m.getMinutes());
        m.pass(75);
        System.out.println("pass(75): minutes " + m.getMinutes() + ", isExpired() = " + m.isExpired());
        System.out.println("getTotalCoins() = " + m.getTotalCoins());
        ParkingMeter b = new ParkingMeter(100);
        b.insertCoins(10);
        System.out.println("meter 100, insertCoins(10): minutes " + b.getMinutes() + ", coins " + b.getTotalCoins());
    }
}`},

{id:'streak',q:2,pts:7,t:{zh:'StreakCounter：連續紀錄',en:'StreakCounter: tracking streaks'},
spec:{zh:`<p>寫一個完整的 <code>StreakCounter</code> 類別，記錄一連串的成功或失敗（例如每天有沒有練習）。</p>
<ul>
<li><code>StreakCounter()</code>：建立一個還沒有任何紀錄的計數器。</li>
<li><code>void record(boolean success)</code>：記錄一次結果。</li>
<li><code>int currentStreak()</code>：回傳目前連續成功的次數（最後一次失敗之後的成功次數）。</li>
<li><code>int bestStreak()</code>：回傳歷來最長的連續成功次數。</li>
<li><code>double successRate()</code>：回傳成功次數 ÷ 總紀錄次數；還沒有紀錄時回傳 0.0。</li>
</ul>
<p>範例：</p>`,en:`<p>Write the complete <code>StreakCounter</code> class, which records a series of successes and failures (for example, whether you practised each day).</p>
<ul>
<li><code>StreakCounter()</code>: creates a counter with no records.</li>
<li><code>void record(boolean success)</code>: records one result.</li>
<li><code>int currentStreak()</code>: returns the number of successes in a row at the end (since the last failure).</li>
<li><code>int bestStreak()</code>: returns the longest run of successes so far.</li>
<li><code>double successRate()</code>: returns successes ÷ total records, or 0.0 if there are no records.</li>
</ul>
<p>Example:</p>`},
given:{zh:`StreakCounter s = new StreakCounter();
s.record(true);
s.record(true);
s.record(true);
s.record(false);
s.record(true);
s.currentStreak();   // 1
s.bestStreak();      // 3
s.successRate();     // 0.8  ( 4 / 5 )`,en:`StreakCounter s = new StreakCounter();
s.record(true);
s.record(true);
s.record(true);
s.record(false);
s.record(true);
s.currentStreak();   // 1
s.bestStreak();      // 3
s.successRate();     // 0.8  ( 4 / 5 )`},
rub:{zh:['instance variables 都是 private，足以記錄目前連續、最長連續、成功次數、總次數','constructor 把所有計數初始化為 0','record 成功時目前連續加 1','record 失敗時目前連續歸 0','最長連續在需要時更新（目前連續超過它時）','currentStreak 和 bestStreak 回傳正確的值','successRate 用 double 除法，沒有紀錄時回傳 0.0'],
en:['Instance variables are all private and track the current streak, best streak, successes and total','Constructor initialises every count to 0','record adds 1 to the current streak on success','record resets the current streak to 0 on failure','The best streak is updated when the current streak exceeds it','currentStreak and bestStreak return the correct values','successRate uses double division and returns 0.0 with no records']},
starter:`public class StreakCounter {

}`,
ans:`public class StreakCounter {
    private int current;
    private int best;
    private int successes;
    private int total;

    public StreakCounter() {
        current = 0;
        best = 0;
        successes = 0;
        total = 0;
    }

    public void record(boolean success) {
        total++;
        if (success) {
            successes++;
            current++;
            if (current > best) {
                best = current;
            }
        } else {
            current = 0;
        }
    }

    public int currentStreak() {
        return current;
    }

    public int bestStreak() {
        return best;
    }

    public double successRate() {
        if (total == 0) {
            return 0.0;
        }
        return (double) successes / total;
    }
}`,
tpl:`${A}

class Main {
    public static void main(String[] args) {
        StreakCounter s = new StreakCounter();
        System.out.println("new: current " + s.currentStreak() + ", best " + s.bestStreak() + ", rate " + s.successRate());
        s.record(true);
        s.record(true);
        s.record(true);
        System.out.println("T T T: current " + s.currentStreak() + ", best " + s.bestStreak());
        s.record(false);
        System.out.println("T T T F: current " + s.currentStreak() + ", best " + s.bestStreak());
        s.record(true);
        System.out.println("T T T F T: current " + s.currentStreak() + ", best " + s.bestStreak() + ", rate " + s.successRate());
        s.record(true);
        s.record(true);
        s.record(true);
        System.out.println("... T T T: current " + s.currentStreak() + ", best " + s.bestStreak());
        StreakCounter f = new StreakCounter();
        f.record(false);
        f.record(false);
        System.out.println("F F: current " + f.currentStreak() + ", best " + f.bestStreak() + ", rate " + f.successRate());
    }
}`},

/* ============ Q3 ArrayList ============ */
{id:'board',q:3,pts:5,t:{zh:'ScoreBoard：刪除低分',en:'ScoreBoard: removing low scores'},
spec:{zh:`<p><code>ScoreBoard</code> 類別有一個 instance variable：</p>`,en:`<p>The <code>ScoreBoard</code> class has one instance variable:</p>`},
given:`private ArrayList<Integer> scores;`,
spec2:{zh:`<p>寫出方法 <code>public int removeBelow(int min)</code>：把 scores 裡所有<b>小於</b> min 的分數刪掉，其他元素的順序不變，並回傳總共刪了幾個。</p><p>例如 scores 是 <code>[70, 45, 45, 90, 30]</code>，呼叫 <code>removeBelow(50)</code> 後，scores 變成 <code>[70, 90]</code>，回傳 3。</p>`,en:`<p>Write <code>public int removeBelow(int min)</code>, which removes every score <b>less than</b> min from scores, keeps the remaining elements in order, and returns how many were removed.</p><p>For example, if scores is <code>[70, 45, 45, 90, 30]</code>, then after <code>removeBelow(50)</code> scores is <code>[70, 90]</code> and the method returns 3.</p>`},
rub:{zh:['正確走訪整個 scores（索引範圍沒有超出）','用 get 取值並和 min 正確比較（<）','刪除時不會漏掉相鄰的元素（倒著走，或刪除後不要 i++）','正確計算並回傳刪除數量','沒有改變其他元素的順序'],
en:['Traverses all of scores without going out of bounds','Uses get and compares with min correctly (<)','Does not skip adjacent elements when removing (go backwards, or don’t i++ after a removal)','Counts and returns the number removed','Keeps the other elements in their original order']},
starter:`public int removeBelow(int min) {

}`,
ans:`public int removeBelow(int min) {
    int count = 0;
    for (int i = scores.size() - 1; i >= 0; i--) {
        if (scores.get(i) < min) {
            scores.remove(i);
            count++;
        }
    }
    return count;
}`,
tpl:`import java.util.ArrayList;

class ScoreBoard {
    private ArrayList<Integer> scores;
    public ScoreBoard(int[] s) {
        scores = new ArrayList<Integer>();
        for (int x : s) {
            scores.add(x);
        }
    }
    public String toString() { return scores.toString(); }
${A}
}

public class Main {
    public static void main(String[] args) {
        ScoreBoard b = new ScoreBoard(new int[] {70, 45, 45, 90, 30});
        System.out.println("[70, 45, 45, 90, 30] removeBelow(50) = " + b.removeBelow(50) + ", scores " + b);
        ScoreBoard c = new ScoreBoard(new int[] {10, 20, 30});
        System.out.println("[10, 20, 30] removeBelow(50) = " + c.removeBelow(50) + ", scores " + c);
        ScoreBoard d = new ScoreBoard(new int[] {60, 50, 70});
        System.out.println("[60, 50, 70] removeBelow(50) = " + d.removeBelow(50) + ", scores " + d);
        ScoreBoard e = new ScoreBoard(new int[] {});
        System.out.println("[] removeBelow(50) = " + e.removeBelow(50) + ", scores " + e);
    }
}`},

{id:'stock',q:3,pts:5,t:{zh:'Inventory：低庫存清單',en:'Inventory: low-stock report'},
spec:{zh:`<p>商店用 <code>Item</code> 物件記錄每樣商品，用 <code>Inventory</code> 類別管理所有商品。</p>`,en:`<p>A shop records each product as an <code>Item</code>, and manages them all with the <code>Inventory</code> class.</p>`},
given:`public class Item
{
    /** Returns the name of the item. */
    public String getName()
    { /* implementation not shown */ }

    /** Returns how many are in stock (always >= 0). */
    public int getQuantity()
    { /* implementation not shown */ }
}

public class Inventory
{
    private ArrayList<Item> items;

    public ArrayList<String> lowStock(int threshold)
    { /* to be implemented */ }
}`,
spec2:{zh:`<p>寫出 <code>lowStock</code>：</p><ul><li>回傳一個新的 <code>ArrayList&lt;String&gt;</code>，依原本的順序放入數量<b>小於</b> <code>threshold</code> 的商品名稱。</li><li>同時把數量是 <b>0</b> 的商品從 <code>items</code> 裡刪掉（它們的名稱仍然要放進回傳的清單）。其他商品的順序不變。</li></ul>
<p>例如 items 依序是 pen(12)、glue(0)、tape(3)、ruler(0)、clip(40)，呼叫 <code>lowStock(5)</code> 回傳 <code>[glue, tape, ruler]</code>，之後 items 剩 pen、tape、clip。</p>`,
en:`<p>Write <code>lowStock</code>, which:</p><ul><li>returns a new <code>ArrayList&lt;String&gt;</code> holding, in their original order, the names of the items whose quantity is <b>less than</b> <code>threshold</code>;</li><li>also removes every item whose quantity is <b>0</b> from <code>items</code> (their names still go in the returned list). The other items stay in order.</li></ul>
<p>For example, if items holds pen(12), glue(0), tape(3), ruler(0), clip(40), then <code>lowStock(5)</code> returns <code>[glue, tape, ruler]</code>, and items is left with pen, tape and clip.</p>`},
rub:{zh:['建立新的 ArrayList<String>，並在最後回傳','走訪 items 的每個元素，用 getQuantity() 和 threshold 比較','依原本的順序把符合的 getName() 加進回傳清單','把數量 0 的商品從 items 刪除，不會漏掉相鄰的元素','刪除後回傳清單的順序仍然是原本的順序'],
en:['Creates a new ArrayList<String> and returns it at the end','Traverses every element of items, comparing getQuantity() with threshold','Adds the matching getName() values to the result in the original order','Removes items with quantity 0 from items without skipping adjacent elements','The returned list is still in the original order despite the removals']},
starter:`public ArrayList<String> lowStock(int threshold) {

}`,
ans:`public ArrayList<String> lowStock(int threshold) {
    ArrayList<String> result = new ArrayList<String>();
    int i = 0;
    while (i < items.size()) {
        Item it = items.get(i);
        if (it.getQuantity() < threshold) {
            result.add(it.getName());
        }
        if (it.getQuantity() == 0) {
            items.remove(i);
        } else {
            i++;
        }
    }
    return result;
}`,
tpl:`import java.util.ArrayList;

class Item {
    private String name;
    private int qty;
    public Item(String n, int q) { name = n; qty = q; }
    public String getName() { return name; }
    public int getQuantity() { return qty; }
    public String toString() { return name + "(" + qty + ")"; }
}

class Inventory {
    private ArrayList<Item> items;
    public Inventory() { items = new ArrayList<Item>(); }
    public void add(String n, int q) { items.add(new Item(n, q)); }
    public String toString() { return items.toString(); }
${A}
}

public class Main {
    public static void main(String[] args) {
        Inventory a = new Inventory();
        a.add("pen", 12); a.add("glue", 0); a.add("tape", 3); a.add("ruler", 0); a.add("clip", 40);
        System.out.println("lowStock(5) = " + a.lowStock(5) + ", items " + a);
        Inventory b = new Inventory();
        b.add("a", 0); b.add("b", 0); b.add("c", 7);
        System.out.println("lowStock(1) = " + b.lowStock(1) + ", items " + b);
        Inventory c = new Inventory();
        c.add("x", 9); c.add("y", 2);
        System.out.println("lowStock(2) = " + c.lowStock(2) + ", items " + c);
    }
}`},

{id:'sorted',q:3,pts:5,t:{zh:'SortedList：不重複的插入',en:'SortedList: inserting without duplicates'},
spec:{zh:`<p><code>SortedList</code> 類別有一個 instance variable，裡面的數字<b>由小到大排好、沒有重複</b>：</p>`,en:`<p>The <code>SortedList</code> class has one instance variable, whose numbers are <b>in increasing order with no duplicates</b>:</p>`},
given:`private ArrayList<Integer> nums;`,
spec2:{zh:`<p>寫出 <code>public int insertUnique(int value)</code>：</p><ul><li>如果 <code>value</code> 已經在 nums 裡，不做任何改變，回傳 <code>-1</code>。</li><li>否則把 value 插入到正確的位置，讓 nums 仍然由小到大排好，並回傳它被插入的索引。</li></ul>
<pre>// nums 是 [3, 8, 15]
insertUnique(10)   // 回傳 2，nums 變成 [3, 8, 10, 15]
insertUnique(1)    // 回傳 0，nums 變成 [1, 3, 8, 10, 15]
insertUnique(20)   // 回傳 5，放在最後
insertUnique(8)    // 回傳 -1，nums 不變</pre>`,
en:`<p>Write <code>public int insertUnique(int value)</code>:</p><ul><li>If <code>value</code> is already in nums, change nothing and return <code>-1</code>.</li><li>Otherwise insert value at the correct position so nums stays in increasing order, and return the index where it was inserted.</li></ul>
<pre>// nums is [3, 8, 15]
insertUnique(10)   // returns 2, nums becomes [3, 8, 10, 15]
insertUnique(1)    // returns 0, nums becomes [1, 3, 8, 10, 15]
insertUnique(20)   // returns 5, added at the end
insertUnique(8)    // returns -1, nums unchanged</pre>`},
rub:{zh:['走訪 nums 找出第一個大於或等於 value 的位置','發現 value 已經存在時回傳 -1，而且不改變 nums','用 add(index, value) 插入在正確位置','value 比所有元素都大（或清單是空的）時放在最後','回傳插入的索引'],
en:['Traverses nums to find the first element greater than or equal to value','Returns -1 without changing nums when value is already present','Inserts at the correct position with add(index, value)','Adds value at the end when it is larger than every element (or the list is empty)','Returns the index where value was inserted']},
starter:`public int insertUnique(int value) {

}`,
ans:`public int insertUnique(int value) {
    for (int i = 0; i < nums.size(); i++) {
        if (nums.get(i) == value) {
            return -1;
        }
        if (nums.get(i) > value) {
            nums.add(i, value);
            return i;
        }
    }
    nums.add(value);
    return nums.size() - 1;
}`,
tpl:`import java.util.ArrayList;

class SortedList {
    private ArrayList<Integer> nums;
    public SortedList(int[] a) {
        nums = new ArrayList<Integer>();
        for (int x : a) {
            nums.add(x);
        }
    }
    public String toString() { return nums.toString(); }
${A}
}

public class Main {
    public static void main(String[] args) {
        SortedList s = new SortedList(new int[] {3, 8, 15});
        System.out.println("insertUnique(10) = " + s.insertUnique(10) + ", nums " + s);
        System.out.println("insertUnique(1) = " + s.insertUnique(1) + ", nums " + s);
        System.out.println("insertUnique(20) = " + s.insertUnique(20) + ", nums " + s);
        System.out.println("insertUnique(8) = " + s.insertUnique(8) + ", nums " + s);
        System.out.println("insertUnique(20) = " + s.insertUnique(20) + ", nums " + s);
        SortedList e = new SortedList(new int[] {});
        System.out.println("empty: insertUnique(5) = " + e.insertUnique(5) + ", nums " + e);
    }
}`},

/* ============ Q4 二維陣列 ============ */
{id:'seats',q:4,pts:6,t:{zh:'Theater：劃位',en:'Theater: reserving seats'},
spec:{zh:`<p>戲院的座位用二維陣列表示。<code>null</code> 代表空位，否則存的是訂位人的名字。</p>`,en:`<p>A theater’s seats are stored in a 2D array. <code>null</code> means the seat is empty; otherwise it holds the name of the person who booked it.</p>`},
given:`public class Theater
{
    private String[][] seats;

    /** Returns the name in the seat, or null if it is empty. */
    public String getSeat(int r, int c)
    { return seats[r][c]; }

    /** Part (a) */
    public int emptyInRow(int r)
    { /* to be implemented in part (a) */ }

    /** Part (b) */
    public boolean reserve(int n, String name)
    { /* to be implemented in part (b) */ }
}`,
spec2:{zh:`<h3>(a) emptyInRow（2 分）</h3><p>回傳第 <code>r</code> 列有幾個空位。</p>
<h3>(b) reserve（4 分）</h3><p>幫 <code>name</code> 訂 <code>n</code> 個<b>同一列、相鄰</b>的空位。從第 0 列開始往下找，每一列從左往右找，用找到的<b>第一組</b>位置，把這 n 個位置都設成 <code>name</code>，回傳 <code>true</code>。整個戲院都找不到就不改任何東西，回傳 <code>false</code>。前置條件：<code>n &gt;= 1</code>。</p>
<p>例如（<code>.</code> 是空位）：</p><pre>row 0:  A  A  .  .  A
row 1:  .  .  .  B  .
reserve(3, "C")  // row 0 只有 2 個相鄰空位，用 row 1 的第 0–2 個，回傳 true
reserve(3, "D")  // 找不到，回傳 false</pre>`,
en:`<h3>(a) emptyInRow (2 points)</h3><p>Return the number of empty seats in row <code>r</code>.</p>
<h3>(b) reserve (4 points)</h3><p>Book <code>n</code> empty seats <b>next to each other in the same row</b> for <code>name</code>. Search from row 0 downward, and each row from left to right; use the <b>first</b> block found, set all n seats to <code>name</code>, and return <code>true</code>. If there is no such block anywhere, change nothing and return <code>false</code>. Precondition: <code>n &gt;= 1</code>.</p>
<p>For example (<code>.</code> is an empty seat):</p><pre>row 0:  A  A  .  .  A
row 1:  .  .  .  B  .
reserve(3, "C")  // row 0 has only 2 empty seats together; uses row 1, seats 0–2; returns true
reserve(3, "D")  // no block left; returns false</pre>`},
rub:{zh:['(a) 走訪第 r 列的每一行（用 seats[r].length）','(a) 用 == null 判斷空位並回傳正確的數量','(b) 走訪每一列，以及每一個可能的起點，不超出範圍','(b) 正確判斷從某個起點開始的 n 個位置是否全部是空的','(b) 找到第一組就把 n 個位置設成 name 並回傳 true（不會訂到第二組）','(b) 找不到時回傳 false，而且沒有改到任何位置'],
en:['(a) Traverses every column of row r (using seats[r].length)','(a) Tests for an empty seat with == null and returns the correct count','(b) Traverses every row and every possible starting seat without going out of bounds','(b) Correctly checks that all n seats from a starting seat are empty','(b) Fills the first block found with name and returns true (does not book a second block)','(b) Returns false with no seat changed when no block exists']},
starter:`// (a)
public int emptyInRow(int r) {

}

// (b)
public boolean reserve(int n, String name) {

}`,
ans:`public int emptyInRow(int r) {
    int count = 0;
    for (int c = 0; c < seats[r].length; c++) {
        if (seats[r][c] == null) {
            count++;
        }
    }
    return count;
}

public boolean reserve(int n, String name) {
    for (int r = 0; r < seats.length; r++) {
        for (int start = 0; start + n <= seats[r].length; start++) {
            boolean ok = true;
            for (int c = start; c < start + n; c++) {
                if (seats[r][c] != null) {
                    ok = false;
                }
            }
            if (ok) {
                for (int c = start; c < start + n; c++) {
                    seats[r][c] = name;
                }
                return true;
            }
        }
    }
    return false;
}`,
tpl:`class Theater {
    private String[][] seats;
    public Theater(String[] rows) {
        seats = new String[rows.length][rows[0].length()];
        for (int r = 0; r < rows.length; r++) {
            for (int c = 0; c < rows[r].length(); c++) {
                String ch = rows[r].substring(c, c + 1);
                if (!ch.equals(".")) {
                    seats[r][c] = ch;
                }
            }
        }
    }
    public String getSeat(int r, int c) { return seats[r][c]; }
    public String show() {
        String s = "";
        for (int r = 0; r < seats.length; r++) {
            if (r > 0) s += " / ";
            for (int c = 0; c < seats[r].length; c++) {
                if (seats[r][c] == null) s += ".";
                else s += seats[r][c];
            }
        }
        return s;
    }
${A}
}

public class Main {
    public static void main(String[] args) {
        Theater t = new Theater(new String[] {"AA..A", "...B."});
        System.out.println("emptyInRow(0) = " + t.emptyInRow(0));
        System.out.println("emptyInRow(1) = " + t.emptyInRow(1));
        System.out.println("reserve(3, C) = " + t.reserve(3, "C") + "   " + t.show());
        System.out.println("reserve(3, D) = " + t.reserve(3, "D") + "   " + t.show());
        System.out.println("reserve(2, E) = " + t.reserve(2, "E") + "   " + t.show());
        System.out.println("reserve(1, F) = " + t.reserve(1, "F") + "   " + t.show());
        Theater u = new Theater(new String[] {"...", "..."});
        System.out.println("reserve(3, G) = " + u.reserve(3, "G") + "   " + u.show());
    }
}`},

{id:'heat',q:4,pts:6,t:{zh:'Heatmap：溫度地圖',en:'Heatmap: a temperature map'},
spec:{zh:`<p>一張溫度地圖用 <code>int</code> 二維陣列表示，每一格是一個區域的溫度。陣列至少 1 列 1 行。</p>`,en:`<p>A temperature map is a 2D <code>int</code> array; each cell is the temperature of one area. The array has at least one row and one column.</p>`},
given:`public class Heatmap
{
    private int[][] temps;

    /** Part (a) */
    public int hottestColumn()
    { /* to be implemented in part (a) */ }

    /** Part (b) */
    public int countPeaks()
    { /* to be implemented in part (b) */ }
}`,
spec2:{zh:`<h3>(a) hottestColumn（3 分）</h3><p>回傳總和最大的那一<b>行</b>（column）的索引。有好幾行一樣大時，回傳索引最小的。</p>
<h3>(b) countPeaks（3 分）</h3><p>一格是「高峰」的條件：它<b>嚴格大於</b>上、下、左、右四個鄰居中<b>存在的</b>每一個（邊緣的格子鄰居比較少）。回傳高峰的數量。</p>
<pre>temps:  1  5  2
        3  2  8
        9  1  4
hottestColumn()   // 各行總和 13, 8, 14，回傳 2
countPeaks()      // 5、8、9 是高峰，回傳 3</pre>`,
en:`<h3>(a) hottestColumn (3 points)</h3><p>Return the index of the <b>column</b> with the largest sum. If several columns tie, return the smallest index.</p>
<h3>(b) countPeaks (3 points)</h3><p>A cell is a peak if it is <b>strictly greater</b> than each of its up, down, left and right neighbours <b>that exist</b> (cells on the edge have fewer neighbours). Return the number of peaks.</p>
<pre>temps:  1  5  2
        3  2  8
        9  1  4
hottestColumn()   // column sums 13, 8, 14; returns 2
countPeaks()      // 5, 8 and 9 are peaks; returns 3</pre>`},
rub:{zh:['(a) 外圈跑行、內圈跑列（column-major），算出每一行的總和','(a) 和目前最大值比較，記下索引；平手時保留較小的索引','(a) 回傳正確的索引（最大值的初始值不會造成錯誤，例如全部是負數時）','(b) 走訪每一格','(b) 檢查鄰居前先確認它存在，不會超出範圍','(b) 只有嚴格大於所有存在的鄰居時才計數，並回傳數量'],
en:['(a) Loops over columns on the outside and rows inside (column-major) to compute each column sum','(a) Compares with the current maximum and records the index; keeps the smaller index on a tie','(a) Returns the correct index (the initial maximum does not cause errors, e.g. when all values are negative)','(b) Visits every cell','(b) Checks that a neighbour exists before reading it, never going out of bounds','(b) Counts a cell only when it is strictly greater than every existing neighbour, and returns the count']},
starter:`// (a)
public int hottestColumn() {

}

// (b)
public int countPeaks() {

}`,
ans:`public int hottestColumn() {
    int best = 0;
    int bestSum = 0;
    for (int c = 0; c < temps[0].length; c++) {
        int sum = 0;
        for (int r = 0; r < temps.length; r++) {
            sum += temps[r][c];
        }
        if (c == 0 || sum > bestSum) {
            best = c;
            bestSum = sum;
        }
    }
    return best;
}

public int countPeaks() {
    int count = 0;
    for (int r = 0; r < temps.length; r++) {
        for (int c = 0; c < temps[r].length; c++) {
            int v = temps[r][c];
            boolean peak = true;
            if (r > 0 && temps[r - 1][c] >= v) peak = false;
            if (r < temps.length - 1 && temps[r + 1][c] >= v) peak = false;
            if (c > 0 && temps[r][c - 1] >= v) peak = false;
            if (c < temps[r].length - 1 && temps[r][c + 1] >= v) peak = false;
            if (peak) {
                count++;
            }
        }
    }
    return count;
}`,
tpl:`class Heatmap {
    private int[][] temps;
    public Heatmap(int[][] t) { temps = t; }
${A}
}

public class Main {
    public static void main(String[] args) {
        Heatmap a = new Heatmap(new int[][] {{1, 5, 2}, {3, 2, 8}, {9, 1, 4}});
        System.out.println("map A: hottestColumn() = " + a.hottestColumn());
        System.out.println("map A: countPeaks() = " + a.countPeaks());
        Heatmap b = new Heatmap(new int[][] {{-5, -2, -9}, {-1, -8, -3}});
        System.out.println("all negative: hottestColumn() = " + b.hottestColumn());
        Heatmap c = new Heatmap(new int[][] {{4, 6, 6, 4}});
        System.out.println("one row 4 6 6 4: hottestColumn() = " + c.hottestColumn());
        System.out.println("one row 4 6 6 4: countPeaks() = " + c.countPeaks());
        Heatmap d = new Heatmap(new int[][] {{7}});
        System.out.println("single cell: countPeaks() = " + d.countPeaks());
    }
}`},

{id:'grid',q:4,pts:6,t:{zh:'ArrayTools：建立與轉置',en:'ArrayTools: fill and transpose'},
spec:{zh:`<p><code>ArrayTools</code> 類別有兩個 static 方法，都要<b>建立並回傳新的</b>二維陣列。</p>`,en:`<p>The <code>ArrayTools</code> class has two static methods, each of which <b>creates and returns a new</b> 2D array.</p>`},
given:`public class ArrayTools
{
    /** Part (a)
     *  Precondition: data.length == rows * cols
     */
    public static int[][] fill(int[] data, int rows, int cols)
    { /* to be implemented in part (a) */ }

    /** Part (b)
     *  Precondition: m has at least one row and one column
     */
    public static int[][] transpose(int[][] m)
    { /* to be implemented in part (b) */ }
}`,
spec2:{zh:`<h3>(a) fill（3 分）</h3><p>建立一個 <code>rows</code> 列 <code>cols</code> 行的陣列，依<b>列優先</b>（row-major）順序把 <code>data</code> 的元素依序放進去。</p>
<pre>fill({1, 2, 3, 4, 5, 6}, 2, 3)
// 1 2 3
// 4 5 6</pre>
<h3>(b) transpose（3 分）</h3><p>回傳 <code>m</code> 的轉置：原本的第 r 列第 c 行，放到新陣列的第 c 列第 r 行。原本是 R 列 C 行，結果是 C 列 R 行。不可以改到 <code>m</code>。</p>
<pre>// m:      transpose(m):
// 1 2 3   1 4
// 4 5 6   2 5
//         3 6</pre>`,
en:`<h3>(a) fill (3 points)</h3><p>Create an array with <code>rows</code> rows and <code>cols</code> columns, and place the elements of <code>data</code> into it in <b>row-major</b> order.</p>
<pre>fill({1, 2, 3, 4, 5, 6}, 2, 3)
// 1 2 3
// 4 5 6</pre>
<h3>(b) transpose (3 points)</h3><p>Return the transpose of <code>m</code>: the element in row r, column c goes to row c, column r of the new array. An R-by-C array becomes C-by-R. Do not modify <code>m</code>.</p>
<pre>// m:      transpose(m):
// 1 2 3   1 4
// 4 5 6   2 5
//         3 6</pre>`},
rub:{zh:['(a) 用 new int[rows][cols] 建立大小正確的陣列','(a) 依列優先順序放入 data 的每個元素（例如用 r * cols + c，或另一個計數器）','(a) 回傳新陣列','(b) 建立 m[0].length 列、m.length 行的新陣列','(b) 把 m[r][c] 放到 result[c][r]，走訪每一格且不超出範圍','(b) 回傳新陣列，沒有改到 m'],
en:['(a) Creates an array of the right size with new int[rows][cols]','(a) Places every element of data in row-major order (e.g. r * cols + c, or a separate counter)','(a) Returns the new array','(b) Creates a new array with m[0].length rows and m.length columns','(b) Copies m[r][c] to result[c][r] for every cell without going out of bounds','(b) Returns the new array without modifying m']},
starter:`// (a)
public static int[][] fill(int[] data, int rows, int cols) {

}

// (b)
public static int[][] transpose(int[][] m) {

}`,
ans:`public static int[][] fill(int[] data, int rows, int cols) {
    int[][] result = new int[rows][cols];
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            result[r][c] = data[r * cols + c];
        }
    }
    return result;
}

public static int[][] transpose(int[][] m) {
    int[][] result = new int[m[0].length][m.length];
    for (int r = 0; r < m.length; r++) {
        for (int c = 0; c < m[0].length; c++) {
            result[c][r] = m[r][c];
        }
    }
    return result;
}`,
tpl:`import java.util.Arrays;

class ArrayTools {
${A}
}

public class Main {
    public static String show(int[][] m) {
        String s = "";
        for (int r = 0; r < m.length; r++) {
            s += Arrays.toString(m[r]);
        }
        return s;
    }
    public static void main(String[] args) {
        System.out.println("fill({1..6}, 2, 3) = " + show(ArrayTools.fill(new int[] {1, 2, 3, 4, 5, 6}, 2, 3)));
        System.out.println("fill({1..6}, 3, 2) = " + show(ArrayTools.fill(new int[] {1, 2, 3, 4, 5, 6}, 3, 2)));
        System.out.println("fill({7, 8}, 1, 2) = " + show(ArrayTools.fill(new int[] {7, 8}, 1, 2)));
        int[][] m = {{1, 2, 3}, {4, 5, 6}};
        System.out.println("transpose(2x3) = " + show(ArrayTools.transpose(m)));
        System.out.println("m afterwards = " + show(m));
        System.out.println("transpose(1x1) = " + show(ArrayTools.transpose(new int[][] {{9}})));
        System.out.println("transpose(3x1) = " + show(ArrayTools.transpose(new int[][] {{1}, {2}, {3}})));
    }
}`}
];
})();
