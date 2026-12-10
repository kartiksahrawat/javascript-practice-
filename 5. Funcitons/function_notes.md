Step 0: Function Kya Hai?
    Function ek reusable block of code hota hai jo ek specific kaam karta hai. Socho hume baar-baar console.log("Namaste") likhne se bachna hai. Toh us kaam ko ek naam de kar ek dabbe ({ ... }) mein band kar do. Jab chahiye, tab us naam se chala lenge.
        Ex: function sayNamaste() {
                console.log("Namaste");
            }
            sayNamaste()
            sayNamaste()

Step 1: Function Definition vs Function Call
    Definition(banana): function sayNamaste() { ... } — yahan sirf function create hua hai abhi run nhi hua hai 
    Call/Invoke(chalana): sayNamaste() — bracket () lagate hi code run hota hai. Bina () ke likha naam sirf us function ko refer karta hai, chalata nahi hai.

Step 2: Parameters vs Arguments (Input Dena)
    Agar function ko har baar alag data chahiye, toh usko input dena padta hai.
    Parameter: Function banate waqt jo variable bracket mein likha hota hai (name). Ye ek khali dabba hota hai.
    Argument: Function call karte waqt jo actual value bheji jaati hai ("Kartik").
        Ex: function greet(name) {                         // here name is parameter
                console.log("Hello " + name);
            }
            greet("Kartik"); // "Kartik" is Argument -> Hello Kartik
            greet("Vihana")  // "Vihana" is Argument -> Hello Vihana

Step 3: return Statement (Output Wapas Dena)
    console.log sirf screen par print karta hai, value ko save ya aage use karne ke liye nahi deta. Agar function se koi result bahar chahiye, toh return use hota hai.
        Ex: function add(a, b) {
                return a + b;
            }
            let sum = add(10, 20)
            console.log(sum * 2)
    Note: return chalte hi function wahi ruk jata hai—return ke neeche likha koi bhi code execute nahi hota.

        Ex: function sum(a, b) {
                let ans = a + b;
                return ans;
            }
            sum(5, 3) // kuch bhi output nhi aaega bcos sum(5,3) ki jgh abb 8 aagya but usko naa toh store kiya n naa hi print

        Ex: function sum(a, b) {
                let ans = a + b;
                return ans;
            }
            let x = sum(5, 3)
            console.log(x) // abb output 8 hoga because humne usko x me store kiya and then x ki value ko print kiya 

        Ex: function sum(a, b) {
                let ans = a + b;
                return ans;
            }
            console.log(sum(5, 3)) // iss case me bhi output 8 hoga because humne usko direct hi print krva diya 
    
        Ex: function sum(a, b) {
                let ans = a + b;
            }
            console.log(sum(5, 3)) // iss case me output undefined hoga because humne kuch bhi return nhi kiya hai 

        Ex: function check() {
                return 100;
                return 200;  
            }
            console.log(check()) // 100 because return ke baad kuch bhi likha ho vo kaam nhi krta 

        Ex: function calc(n) {
                if (n < 5) {
                    return n * 2;
                }
                let res = n + 10;
                return res;
                console.log("Done");
            }
            let a = calc(3);
            let b = calc(5);
            console.log("A:", a); // 6
            console.log("B:", b); // 15 and done print nhii hoga
    
Step 4: Types of Functions
    4A: Function Statement / Declaration:
        Ismein sabse pehle function likhte hain, uske turant baad function ka naam likhte hain, phir (), aur phir { ... } ke andar code.
            Ex: function sayHello() {
                    console.log("Hello!");
                }
                sayHello()

        Note: Is tareeke se banaye function ko likhne se pehle bhi call kar sakte hai.(hoisting)

                sayHello()
            Ex: function sayHello() {
                    console.log("Hello!");
                } // Hoisting Explained later
    
    4B. Function Expression (Variable Ke Andar Rakh Kar Banane Ka Tareeka):
        Yahan ek variable (const ya let) banata hai aur = ke baad function likha jata hai. 
        Two Types:
        a. Anonymous Function Expression: Function ka khud ka koi naam nahi hota, bas us variable ka naam hota hai jismein wo rakha gaya hai.
            Ex: let add = function (a, b) {
                    return a + b;
                };
                console.log(add(2, 3)) // 5
            Note: Yahan function ke baad naam nahi hai —sirf (a,b) hai. Function call add(2,3) se hoga.
        
        b. Named Function Expression: Variable ka naam bhi hota hai, aur andar function ka khud ka naam bhi hota hai.
            Ex: let add = function sum(a, b) {
                    return a + b;
                };
                console.log(add(2, 3)) // 5
                console.log(sum(2, 3)) // error: sum is not defined; sum andar wale scope mein hota hai, aur debugging/recursion mein kaam aata hai
            Note: Variable mein store kiye gaye function expressions ko banane se pehle call nahi kar sakte—pehle line aani zaroori hai.

    4C. Arrow Function (Modern Short-Cut Tareeka):
        Ye function likhne ka chhota aur modern tareeka hai. Ismein function shabd nahi likhte—bracket () ke baad => (arrow) lagate hain.
            Ex: let add = (num) => {
                    return num**2;
                };
                console.log(add(2)) 
        
        Single-line shortcut: Agar function ke andar sirf ek hi line hai jo value return kar rahi hai, toh { } aur return dono hata sakta hai:
            Ex: let power = (num) => num**2
                console.log(power(6))

Step 5: Functions as Values
    JavaScript mein functions first-class citizens (values) hote hain. Iska matlab jo kaam hum kisi normal value—jaise number (10) ya string ("Kartik")—ke saath kar sakte hai, wahi kaam hum ek function ke saath bhi kar sakte hai:
        a. Variable mein store karna:   
                                    Ex: function greet(){
                                            return "Hello"
                                        }
                                        let sayHello = greet // bina () ke--> function reference copy hua hai 
                                        console.log(sayHello())

        b. Kisi doosre function ke argument mein pass karna:
                                    Ex: function greet(){
                                            return "Hello"
                                        }
                                        let sayHello = greet  
                                        console.log(sayHello())

                                        function execute(fn){
                                            return fn
                                        }
                                        execute(greet) // execute wale function se kuch farak nhi pada output abhi bhi "Hello" hi hai bcos return fn se jab greet return hua toh usko kisi variable me catch hi nhi kiya tohh kuch extra print nhi hua 

                                    Ex: function greet(){
                                            return "Hello"
                                        }
                                        let sayHello = greet  
                                        console.log(sayHello())

                                        function execute(fn){
                                            return fn
                                        }
                                        console.log(execute(greet)) // hello
                                                                    // [Function: greet]
                                        
                                    Ex: function greet(){
                                            return "Hello"
                                        }
                                        let sayHello = greet  
                                        console.log(sayHello())

                                        function execute(fn){
                                            return fn()
                                        }
                                        console.log(execute(greet)) // hello
                                                                    // hello

                                     Ex: function greet(){
                                            return "Hello"
                                        }
                                        let sayHello = greet  
                                        console.log(sayHello())

                                        function execute(fn){
                                            return fn
                                        }
                                        console.log(execute(greet())) // hello
                                                                      // hello


        c. Kisi function se return karna:
                                    Ex: function greet(){
                                            return "Hello"
                                        }
                                        function outer(){
                                            return greet
                                        }
                                        let outerFn = outer() // now here; outerFn = greet then c.log(outerFn()) means c.log(greet()) tohh output aaya "Hello"
                                        console.log(outerFn())

                                    Ex: function greet(){
                                            return "Hello"
                                        }
                                        function outer(){
                                            return greet()
                                        }
                                        let outerFn = outer() // error: outerFn is not a function
                                        console.log(outerFn())

                                    Ex: function greet(){
                                            return "Hello"
                                        }
                                        function outer(){
                                            return greet()
                                        }
                                        let outerFn = outer() 
                                        console.log(outerFn) // Hello

                                    Ex: function greet(){
                                            return "Hello"
                                        }
                                        function outer(){
                                            return greet
                                        }
                                        let outerFn = outer
                                        console.log(outerFn) // [Function: outer]

                                    Ex: function greet(){
                                            return "Hello"
                                        }
                                        function outer(){
                                            return greet
                                        }
                                        let outerFn = outer() 
                                        console.log(outerFn) // [Function: greet]
        
        Q1. function numVal() {
                return 50;
            }
            const x = numVal;
            console.log(typeof x);
            console.log(x());       // function
                                       50

        Q2. Agar main const x = numVal(); (() ke saath) likh dun, toh x ke andar function store hoga ya 50? // 50

        Q3. function apply(val, fn) {
                return fn(val);
            }
            const double = (n) => n*2
            console.log(apply(8, double)) // 16

Step 6: Callback Functions & Higher-Order Functions
    A. Higher-Order Function (HOF): Jo function kisi doosre function ko argument mein le ya kisi function ko return kare, use Higher-Order Function kehte hain
    B. Callback Function: Jo function kisi doosre function ke argument mein pass kiya jaaye (taaki wo baad mein kisi point par call ho sake), use Callback Function kehte hain.

        Ex1: function sayHi(){
                console.log("hii");
            }
            function runOp(apply){
                console.log("start");
                apply()
            }
            runOp(sayHi)  

            Chronology: a. runOp(sayHi): iss line me runOp invoke hua and sayHi as an argument use hua and catch ki apply naam ke parameter ne 
                            means: fucntion runOp(apply) == function runOp(sayHi)
                        b. runOp run hoga and print hoga "Start" then next line me likha hai apply() means abb apply invoke hua hai but we know that apply is a parameter 
                            and usme argument hai sayHi 
                            means: apply() == sayHi(); so iss line me abb sayHi invoke hua and print hua "Hii"
                            Final Outout: Start 
                                          Hii
            
            Note: Iss code me runOp Function ek HOF hai because vo ek another function ko as an argument use kar rha hai and sayHi function ek callback function hai because sayHii ek argument ki tarah use ho rha hai...

        Ex1:Do Alag Callbacks:
            function logOk(){
                console.log("Okiee");
            }
            function logFail(){
                console.log("Failuu");
            }
            function exe(task){
                task();
            }
            exe(logOk)   // Okiee
            exe(logFail) // Failuu

        Ex2:Callback Ko Value Dena:
            function printVal(val){
                console.log("Value:", val);
            }
            function setUp(num, arg){
                arg(num+1);
            }
            setUp(9,printVal) // 10 

        Ex3:Callback Se Value return Lena
            function addTen(n){
                return n+10;
            }
            function compute(n, rule){
                let out = rule(n)
                return out*2
            }
            console.log(compute(5,addTen)) //30

        Ex4:Condition Ke Hisaab Se Do Callbacks
            function allow(age){
                console.log("Allow:", age);
            }
            function block(age){
                console.log("Block:", age)
            }
            function gate(age, onPass, onFail){
                if (age >= 18) {
                    onPass(age);
                } else {
                    onFail(age);
                }
            }
            gate(21, allow, block); // Allow: 21
            gate(16, allow, block); // Block: 16

        Ex5:Array Ke Har Element Par Callback
            function mapEach(list, rule) {
                const res = [];
                for (let i = 0; i < list.length; i++) {
                    res.push(rule(list[i]));
                }
                return res;
            }
            const nums = [2, 4, 6];
            const tripled = mapEach(nums, (n) => n * 3);
            console.log(tripled) // [6, 12, 18]

        Ex6:HOF Function Return Kare + Phir Callback Mein Pass Ho
            function makeAdder(base) {                     ------> 1. 336 ki vjh se invoke hua n base:5 and abhi andr wala function invoke nii hua hai
                return function(val){
                    return base + val;
                };
            }
            function mapEach(list, rule) {                 ------> 4. list: [1,2,3] and rule: function(val){return 5+val}
                const res = [];
                for (let i = 0; i < list.length; i++) {
                    res.push(rule(list[i]));               ------> 5a. rule(1): fn(1){return 5+1} // 6
                }                                          ------> 5b. rule(2): fn(2){return 5+2} // 7
                return res;                                ------> 5c. rule(3): fn(3){return 5+3} // 8
            }
            const add5 = makeAdder(5);                     ------> 2. add5 == function(val){return 5+val}
            console.log(mapEach([1, 2, 3], add5));         ------> 3. mapEach invoked 
                                                           ------> 6. final output: [6,7,8]

        Q1: Predict Output
            function makeMul(factor) {
                return function (num) {
                    return factor * num;
                };
            }
            function runBoth(x, fn1, fn2) {
                return fn1(x) + fn2(x);                  ---> c. fn1(x)+fn2(x): 2*4 + 3*4 = 20
            }
            const double = makeMul(2);                   ---> a. double: function(num){return 2*num}
            const triple = makeMul(3);                   ---> b. triple: function(num){return 3*num}
            console.log(runBoth(4, double, triple));     ---> d. final output: 20

        Q2. Spot the Bug-->
            function sayDone() {
                console.log("Done!");
            }
            function finish(cb) {
                console.log("Working...");
                cb();
            }
            finish(sayDone())
            -----> iska output check krte hai:  
                    a. finish(sayDone()) ki vjh se sayDone invoke hua and "Done!" print hoga and iss function ne kuch bhi return nii kiya means by default isne undefined       return kiya 
                    b. now; function finish(cb) == finish(undefined); yha par finish invoke hua and "working..." print hua 
                    c. then; cb() == undefined(); error cb is not a function 

            # Fix-->
            function sayDone() {
                console.log("Done!");
            }
            function finish(cb) {
                console.log("Working...");
                cb();
            }
            finish(sayDone) 
            -----> output check krte hai:
                    a. finish(sayDone) yha pr sayDone invoke nhi hua; and finish invoke hua; therefore finish(cb) == finish(sayDone) and print hoga "Working..."
                    b. then cb() == sayDone() call hua and print hoga "Done!"; no error

            #A. If esa hota then-->
            function sayDone() {
                return "Done!";
            }
            function finish(cb) {
                console.log("Working...");
                cb();
            }
            finish(sayDone())
            -----> output check krte hai:
                    a. finish(sayDone); finish ki wajah se pehle sayDone() invoke hua. Andar console.log nahi hai, sirf return "Done!" hai—isliye screen par abhi kuch print nahi hua, aur return value "Done!" (string) mili.
                    b. Now finish(cb) == finish("Done!"); yahan finish invoke hua aur "Working..." print hua.
                    c. Then cb() == "Done!"(); string par () lagane ki wajah se TypeError: cb is not a function aayega.
            
            #B. If esa hota then-->
            function sayDone() {
                return "Done!";
            }
            function finish(cb) {
                console.log("Working...");
                console.log(cb())
            }
            finish(sayDone)
            -----> output check krte hai:
                    a. finish(sayDone) mein sayDone invoke nahi hua; finish invoke hua (cb == sayDone) aur "Working..." print hua.
                    b. Then cb() == sayDone() call hua, usne "Done!" return kiya, aur console.log ne "Done!" print kiya; no error.

            #C. If esa hota then-->
            function sayDone() {
                return "Done!";
            }
            function finish(cb) {
                console.log("Working...");
                cb();
            }
            console.log(finish(sayDone))
            -----> output check krte hai:
                    a. console.log(finish(sayDone)) chalne se pehle andar ka argument finish(sayDone) evaluate hoga. Yahan sayDone bina () ke pass hua hai, toh sayDone abhi invoke nahi hua.
                    b. finish invoke hua (cb == sayDone). Sabse pehle console.log("Working...") chala -> screen par Working... print hua.
                    c. Agli line mein cb() yani sayDone() call hua. Isne "Done!" return kiya, lekin kyunki is return value ko kisi variable mein store nahi kiya aur na hi andar console.log lagaya, isliye "Done!" screen par print nahi hua aur wahin drop ho gaya.
                    d. finish ke andar koi return statement nahi hai, toh finish(sayDone) ne by default undefined return kiya.
                    e. Ab bahar wala console.log(...) us return value (undefined) ko print karega -> screen par undefined print hoga.
                    // Working...
                       undefined

            #D. If esa hota then-->
            function sayDone() {
                return "Done!";
            }
            function finish(cb) {
                console.log("Working...");
                console.log(cb());
            }
            finish(sayDone())
            -----> output check krte hai:
                    a. finish(sayDone()) call hua. sayDone() ke aage () hai, isliye finish ke andar jaane se pehle sayDone() run hoga.
                    b. sayDone() ke andar sirf return "Done!" hai (koi console.log nahi). Isliye abhi kuch print nahi hoga, aur sayDone() ki return value "Done!" (string) banegi.
                    c. Now finish(cb) == finish("Done!") invoke hua. Pehli line console.log("Working...") chali -> screen par Working... print hoga.
                    d. Agli line console.log(cb()) evaluate hogi. Pehle andar ka cb() chalega, yani "Done!"().
                    e. "Done!" ek string hai, function nahi—toh yahin TypeError: cb is not a function aayega (console.log tak pahunchne se pehle hi ruk jayega).

Step 7: Lexical Scoping & Closures 
    A. Lexical Scoping: Ye ek rule hai. Ye decide karta hai ki code mein likhne ki jagah ke hisaab se kaunsa variable kahan accessible hai. Inner scope outer scope ke variables dekh sakta hai; outer scope inner ke nahi.
        Ex:-function authBox() {
                const secret = "key-99";
                function showSecret() {
                    console.log(secret);
                }
                showSecret();
            }
            authBox(); // Output:- Key-99
            ---> Explaination:
                    a. "showSecret" mein "authBox" ke andar likha hai.
                    b. isliye JS engine "secret" ko "showSecret" ke andar na milne par turant "authBox" ke scope mein dhoondhta hai.
                    c. yahan "authBox" abhi chal hi raha hai—ye sirf lexical scoping ka rule hai.

    B. Closure: Ye ek behaviour hai above rule ka. Jab inner function bahar (return hokar ya callback bankar) chala jaaye—jabki outer function ka execution khatam ho chuka ho—tab bhi inner function ka apne lexical scope ke variables ko yaad rakhna aur use karna closure hai. 
        Ex:-function createToken() {
                let hits = 0;
                return function nextHit() {
                    hits = hits + 1;
                    return hits;
                };
            }
            const track = createToken(); // createToken yahan khatam ho gaya
            console.log(track()); // 1
            console.log(track()); // 2
            ---> Explaination:
                    a. createToken() call hua, hits = 0 bana, nextHit return hua, aur createToken ka kaam khatam ho gaya.
                    b. Phir bhi track() call karne par hits gayab nahi hua 0 se 1 hua aur phir 2 hua.
                    c. Outer function khatam hone ke baad bhi nextHit ka hits ko pakde rakhna closure hai.

    Q1. Output Predict Kar:
            function makeTag(prefix) {
                return function format(word) {
                    return prefix + "-" + word;
                };
            }
            const apiTag = makeTag("API");
            console.log(apiTag("auth"));
            console.log(apiTag("user"));


        

        
