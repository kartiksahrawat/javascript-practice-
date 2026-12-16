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
                                    Ex1: function greet(){
                                            return "Hello"
                                        }
                                        function outer(){
                                            return greet
                                        }
                                        let outerFn = outer() // now here; outerFn = greet then c.log(outerFn()) means c.log(greet()) tohh output aaya "Hello"
                                        console.log(outerFn())

                                    Ex2: function greet(){
                                            return "Hello"
                                        }
                                        function outer(){
                                            return greet()
                                        }
                                        let outerFn = outer() // error: outerFn is not a function
                                        console.log(outerFn())

                                    Ex3: function greet(){
                                            return "Hello"
                                        }
                                        function outer(){
                                            return greet()
                                        }
                                        let outerFn = outer() 
                                        console.log(outerFn) // Hello

                                    Ex4: function greet(){
                                            return "Hello"
                                        }
                                        function outer(){
                                            return greet
                                        }
                                        let outerFn = outer
                                        console.log(outerFn) // [Function: outer]

                                    Ex5: function greet(){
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
        Ex:-function outerBox() {
                const msg = "Hello";

                function innerBox() {
                    console.log(msg);
                }
                innerBox();
            }
            outerBox(); // Output:- Hello
            ---> Explaination:
                    a. "msg", "outerBox" ke andar likha hai.
                    b. isliye JS engine "msg" ko "innerBox" ke andar na milne par turant "outerBox" ke scope mein dhoondhta hai.
                    c. yahan "outerBox" abhi chal hi raha hai—ye sirf lexical scoping ka rule hai.

    B. Closure: Ye ek behaviour hai above rule ka. Closure tab banta hai jab:
        a. Ek outer function ke andar ek inner function define ho.
        b. Inner function outer ke kisi variable ko use kare.
        c. Outer function apna execution khatam karke return ho jaaye, lekin inner function ko bahar (kisi variable mein ya return value ke roop mein) rakh liya jaaye.
        d. Jab baad mein us inner function ko call kiya jaaye, toh wo outer function khatam hone ke baad bhi us variable ka access rakhta hai.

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
            console.log(apiTag("auth"));  // API-auth
            console.log(apiTag("user"));  // API-user

    Q2. If greetVihana = sayHello("Vihana") ho jaae toh greetKartik() ka name alag-alag rahega ya overwrite hoga?
            function sayHello(name) {
                return function () {
                    return "Hi " + name;
                };
            } 
            const greetKartik = sayHello("Kartik");
            console.log(greetKartik());  // alag alag rahega because dono ka reference alg alg hi store hoga 

    Q3. Basic Closure & Separate Scopes
            function makeMultiplier(factor) {
                return function multiply(num) {
                    return num * factor;
                };
            } 
            const double = makeMultiplier(2);
            const triple = makeMultiplier(3);
            console.log(double(5)); // 10
            console.log(triple(5)); // 15
            console.log(double(8)); // 16
    
    Q4. State Mutation Inside Closure
            function makeScore() {
                let score = 10;
                return function addPoints(pts) {
                    score = score + pts;
                    return score;
                };
            }
            const player1 = makeScore();
            console.log(player1(5));  // 15
            console.log(player1(10)); // 25

    Q5. Multiple Functions Sharing One Closure
            function makeWallet(initial) {
                let balance = initial;
                return {
                    add(amount) {
                        balance += amount;
                        return balance;
                    },
                    spend(amount) {
                        balance -= amount;
                        return balance;
                    }
                };
            }
            const w = makeWallet(100);
            console.log(w.add(40));   // 140
            console.log(w.spend(30)); // 110
            console.log(w.add(10));   // 120

    Q6. Nested Function Returning Another Function
            function f1(a) {
                return function f2(b) {
                  return function f3(c) {
                    return b + a + c;
                  };
                };
            }
            const step1 = f1("-");
            const step2 = step1("LOG");
            console.log(step2("start"));
            console.log(step2("end"));

    Q7. Shared Lexical Scope vs Separate Calls
            function createCounter() {
                let count = 0;

                function inc() {
                  count++;
                  return count;
                }

                function reset() {
                  count = 0;
                  return count;
                }

                return { inc, reset };
            }

            const c1 = createCounter();
            console.log(c1.inc());      // 1
            console.log(c1.inc());      // 2
            console.log(c1.reset());    // 0   
            console.log(c1.inc());      // 1

    Q8. Edge Case: Missing Argument / Undefined Closure Binding
            function makeGreeter(greeting) {
                return function greet(person) {
                  return `${greeting}, ${person}!`;
                };
            }

            const hi = makeGreeter("Hi");
            console.log(hi());          // Hi, undefined!
            console.log(hi("Rohan"));   // Hi, Rohan!

Step 8: Default & Rest Parameters (=, ...)
    1. Default Parameter (=): Jab function call karte waqt koi argument pass nahi kiya jaata ya undefined bheja jaata hai, tab parameter apni default value le leta hai.
        NOTE: undefined vs null- undefined (ya missing argument) par default chalta hai. Lekin null pass karne par default nahi chalta, kyunki JavaScript mein null ek explicit value hai.
        Ex: function greet(name = "Guest") {
                return "Hi " + name;
            }
            console.log(greet());          // "Hi Guest"
            console.log(greet(undefined)); // "Hi Guest"
            console.log(greet(null));      // "Hi null"

    2. Rest Parameter (...): Rest parameter bache hue saare arguments ko pack karke ek real Array bana deta hai. Real array hone ki wajah se ispar .map(), .filter(), .reduce   (), aur .length seedha kaam karte hain.
        NOTE: Ordering Rule- Rest parameter hamesha parameter list ke end mein aana chahiye (function sum(base, ...nums)). Agar beech ya shuru mein likha, toh SyntaxError aayega.
        Ex: function totalScore(bonus, ...points) {
                let sum = bonus;
                for (let i = 0; i < points.length; i++) {
                    sum += points[i];
                }
                return sum;
            }
            console.log(totalScore(10, 20, 30, 40)); // 100

    3. "arguments" vs Rest Parameter: Purane arguments object mein saare arguments aate hain, lekin wo array-like hota hai (real Array nahi) aur arrow functions ke paas apna arguments nahi hota. Isliye modern code mein ...rest zyada clean aur safe maana jaata hai.
        Ex1:...rest 
            function makeTeam(leader = "Unassigned", ...members) {
                return {
                    leader: leader,
                    count: members.length,
                    members: members
                };
            }
            console.log(makeTeam(undefined, "Aarav", "Riya"));  { leader: "Unassigned", count: 2, members: ["Aarav", "Riya"] }
            console.log(makeTeam(null, "Aarav")); { leader: null, count: 1, members: ["Aarav"] }
        
        Ex2:...rest- ye normal function and arrow me dono me kaam krta hai 
            function sumNormal(...nums) {
                let total = 0;
                for (let i = 0; i < arguments.length; i++) {
                    total += nums[i];
                }   
                return total;
            }
            console.log(sumNormal(10, 20)); // 30

        Ex3:arguments- ye only normal function me kaam krta hai; arrow function me ye reference error show krta hai!
            function sumNormal() {
                let total = 0;
                for (let i = 0; i < arguments.length; i++) {
                    total += arguments[i];
                }   
                return total;
            }
            console.log(sumNormal(10, 20)); // 30
        
        Ex4:arguments in arrow function 
            let sumAll = () => {
                let total = 0;
                for (let i = 0; i < arguments.length; i++) {
                    total += arguments[i];
                }   
                return total;
            }
            console.log(sumAll(10, 20)); // ReferenceError: arguments is not defined

Step 9: Pass-by-Value vs. Pass-by-Reference
    1. Primitive Types(number, string, boolean, undefined, null): Inke saath Pass-by-Value hota hai—yani asli value ki copy parameter mein jaati hai. Function ke parameter ko badalne se bahar ke original variable par koi asar nahi padta. Dono (bahar ka variable aur andar ka parameter) memory mein alag-alag jagah rakhte hain.
        Ex: function increase(num) {
              num = num + 10;
              return num;
            }

            let count = 5;
            let result = increase(count);

            console.log(result); // 15 (function ne naya badla hua value return kiya)
            console.log(count);  // 5  (bahar wala original variable safe hai)

    2. Non-Primitive Types (object, array, function) — Brief Idea: Inke saath reference (memory address) ki copy jaati hai—asli poora data copy nahi hota. Kyunki dono ek hi memory location ko point kar rahe hote hain, isliye andar se kiya gaya change bahar bhi dikh sakta hai. Iska poora detail (mutation vs. rebinding) hum Objects aur Arrays ke time cover karenge.

        Q: function updateText(msg) {
              msg = msg + "!";
              return msg;
            }
            let greeting = "Hello";
            console.log(updateText(greeting)) // Hello!: msg ko "Hello" ki copy mili, andar "Hello!" bana aur return msg se wapas aaya, toh pehla console.log "Hello!" print karega.
            console.log(greeting);  // Hello: greeting ek primitive string hai aur uski original value change nahi hui, toh doosra console.log "Hello" print karega.

Step 10: Hoisting Details & TDZ (Temporal Dead Zone)
    A. Hoisting: Code chalne (line-by-line execution) se pehle JavaScript engine poora scope ek baar scan karta hai aur declarations ke liye memory mein jagah taiyaar karta hai. Isi prep-work ko Hoisting kehte hain. Lekin har cheez same tarike se hoist nahi hoti—kuch poori value/body ke saath ready milti hain, kuch undefined hoti hain, aur kuch initialization se pehle touch karne par error deti hain.
        Ex i: Poori Body Ke Saath Ready (function declaration): Yahan poora function body ke saath pehle hi set milta hai, isliye upar call karne par bhi chal jaata hai:
            greet(); // "Namaste!" (pehle hi body ke saath ready tha)
            function greet() {
              console.log("Namaste!");
            }

        Ex ii: Pehle undefined Milta Hai (var ke saath): Yahan variable hoist hokar initially undefined banta hai—value/function baad mein assign hoti hai
            console.log(points); // undefined (abhi value assign nahi hui, par variable exist karta hai)
            var points = 50;
            console.log(points); // 50 (ab value assign ho chuki hai)
        
        Ex iii: Initialization Se Pehle Touch Karne Par Error (const / let + TDZ): Yahan const / let ki initialization line se pehle call karoge toh seedha ReferenceError aayega:
            a. console.log(score); // ReferenceError: Cannot access 'score' before initialization
            const score = 100;

            b. double(5); // ReferenceError: Cannot access 'double' before initialization
               const double = (n) => n * 2;

    B. TDZ (Temporal Dead Zone): TDZ ka basic meaning ye hai ki jab hum let ya const se koi variable ya function expression banata hai, toh: Block/scope shuru hone se lekar
        Uske assign (=) hone wali line tak jo time period hota hai, wahi TDZ hai. Is time ke andar agar tune us naam ko read ya call kiya, toh JavaScript seedha ReferenceError dega.
        Ex1: TDZ Line-by-Line (Kaise Shuru Aur Khatam Hota Hai)
            {
                // <-- YAHAN SE TDZ SHURU HUA (`x` ke liye)
                // console.log(x); // Agar yahan likha -> ReferenceError! (Kyunki x abhi TDZ mein hai)
                let x = 25;         // <-- YAHAN TDZ KHATAM HUA (x ko value mil gayi)
                console.log(x);     // 25 -> Ab safe hai, TDZ nikal chuka hai
            }
        
        Ex2: TDZ Function Ke Saath (const / let Function Expression & Arrow Function)
            sayHello(); // <-- TDZ KE ANDAR CALL: ReferenceError!
            const sayHello = function () { // <-- YAHAN TDZ KHATAM HUA
              return "Namaste";
            };
            console.log(sayHello()); // <-- TDZ KE BAAD CALL: "Namaste"

        Ex3: Arrow function mein bhi same rule:
            square(); // <-- TDZ KE ANDAR CALL: ReferenceError!
            const square = (n) => n*n // <-- YAHAN TDZ KHATAM HUA
            console.log(square(4)); // <-- TDZ KE BAAD CALL: 16

        NOTE: var Ke Saath TDZ Kyun Nahi Hota?: Kyunki var apni line se pehle hi undefined ban jaata hai (var a = undefined), isliye pehle touch karne par ReferenceError nahi aata—undefined milta hai (ya function ho toh TypeError: ... is not a function).

    C. Functions Ke Saath: Jab code execute hota hai, tab functions banane ke 4 tareekon ka behavior alag-alag hota hai:
        C1: Function Declaration (function name() {}) — Poori Body Hoist Hoti Hai
            => Function declaration apni poori body ke saath hoist hota hai.
            => ispar TDZ nahi lagta— hum ise likhne ki line se pehle bhi call kar sakte hai.
            Ex: 
                sayWelcome("Kartik"); // "Welcome, Kartik" -> pehle call kiya, phir bhi chala
                function sayWelcome(userName) {
                  console.log("Welcome, " + userName);
                }

        C2: Function Expression with const / let — TDZ Lagta Hai (ReferenceError)
            => Yahan calc ek const variable hai jo function hold kar raha hai.
            => Initialization line se pehle call karne par ReferenceError aata hai kyunki calc abhi TDZ mein hai.
            Ex:
                calc(4); // ReferenceError: Cannot access 'calc' before initialization
                const calc = function (num) {
                  return num + 10;
                }

        C3: Arrow Function with const / let — TDZ Lagta Hai (ReferenceError)
            => Arrow function bhi const (ya let) variable ke andar store hoti hai, isliye iska bhi TDZ hota hai.
            => Initialization line se pehle call karne par ReferenceError aata hai.
            Ex:
                triple(3); // ReferenceError: Cannot access 'triple' before initialization
                const triple = (n) => n * 3;

        C4: Function Expression with var — undefined Hoist Hota Hai (TypeError)
            => var hoist hokar shuru mein undefined ban jaata hai (function nahi!).
            => Agar pehle call karega, toh undefined(...) chalane ki koshish hogi aur TypeError aayega.
            Ex: 
                runTask(); // TypeError: runTask is not a function
                var runTask = function () {
                  console.log("Task done");
                };
        
        ## Topics to cover but after studying ARRAY & OBJECT
            => Pass-by-Reference (Mutation vs. Rebinding)
            => Object / Array Return & Parameter Destructuring
            => Method vs. Standalone Function (this binding)
        
        Q:  console.log(checkStatus());
            const checkStatus = function () {
                return "Ready";
            };
            a. Is code mein kaun sa error aayega (ReferenceError ya TypeError), aur kyun?
                => ReferenceError aayega kyunki checkStatus const se bana hai aur apni initialization line se pehle TDZ (Temporal Dead Zone) mein hai. TypeError tab aata jab var checkStatus = function() {} hota (kyunki tab checkStatus pehle undefined hota aur undefined() call karne par TypeError aata)
            
            b. Agar const checkStatus = function () { return "Ready"; }; ki jagah function checkStatus() { return "Ready"; } likh dein, toh kya output aayega?
                => Agar function checkStatus() { return "Ready"; } (function declaration) hota, toh poori body hoist hoti aur output "Ready" aata.

Step 11: First-Class Functions & Higher-Order Functions (Pure Functions Focus)
JavaScript mein functions ko First-Class Citizens maana jaata hai. 
    A. First-Class Function Ka Kya Matlab Hai? Ek function ke saath tu wahi sab kar sakta hai jo ek normal value ke saath karta hai:
        => Variable mein store karna: const fn = function() {};
        => Doosre function mein argument (callback) ki tarah pass karna: runner(fn)
        => Kisi function ke andar se return karna: return innerFn

        Ex: const doubleNum = function (n) {
              return n * 2;
            };

            const plusFive = function (n) {
              return n + 5;
            };

            function applyTwice(value, operation) {
              const firstResult = operation(value);
              return operation(firstResult);
            }

            console.log(applyTwice(3, doubleNum)); // 12 (3 -> 6 -> 12)
            console.log(applyTwice(3, plusFive));  // 13 (3 -> 8 -> 13)

    B. Higher-Order Function (HOF) Kya Hai? Koi bhi aisa function jo:
        => Ya toh kisi function ko argument ke roop mein le (callback),
        => Ya phir ek naya function return kare, usse Higher-Order Function kehte hain.
        => Upar wale example mein applyTwice ek Higher-Order Function hai, aur doubleNum / plusFive usmein pass hone wale callback functions hain.

        Ex: function createAdder(fixedAdd) {
                return function (inputNum) {
                    return inputNum + fixedAdd;
                };
            }
            const addTen = createAdder(10);
            console.log(addTen(5));  // 15
            console.log(addTen(20)); // 30

        Ex: function compute(a, b, action) {
                return action(a, b);
            }
            const subtract = (x, y) => x - y;
            console.log(compute(15, 4, subtract))
            a. Is code mein Higher-Order Function kaun sa hai, aur callback function kaun sa hai?
            => compute ek Higher-Order Function (HOF) hai kyunki wo doosre function ko argument ke roop mein le raha hai & subtract ek callback function hai kyunki wo compute ke andar pass hokar wahan call ho raha hai.

            b. console.log(compute(15, 4, subtract)) ka output kya aayega?
            => 11
    
Step 12: Pure vs. Impure Functions & Side Effects
    1. Pure Function: Ek function pure tab hota hai jab usmein do baatein pakki hon:
        a. Same Input -> Same Output: Agar hum same arguments bhejenge, toh wo hamesha same value return karega (kisi external/badalti cheez par depend nahi karega).
        b. No Side Effects: Function apne bahar kisi cheez ko change/mutate nahi karega—na bahar ke variable ko overwrite karega, na global state badlega, na I/O/DOM touch   karega.
        Ex: 
            function sumRange(start, end) {
              let total = 0;
              for (let i = start; i <= end; i++) {
                total = total + i;
              }
              return total;
            }
            console.log(sumRange(1, 5)); // 15
            console.log(sumRange(1, 5)); // hamesha 15 hi dega, bahar kuch nahi badla

    2. Impure Function & Side Effects: Jab koi function bahar ki duniya ko affect karta hai ya aisi cheez par depend karta hai jo function ke baahar se badal sakti hai, toh wo impure hai, aur us bahari badlav ko side effect kehte hain.
        Case A: Bahar Ke Variable Ko Badalna (Side Effect)
            Ex: let runsTotal = 0;
                function addRuns(scored) {
                  runsTotal = runsTotal + scored; // bahar ke variable ko mutate kar raha hai
                  return runsTotal;
                }
                console.log(addRuns(6)); // 6
                console.log(addRuns(6)); // ab 12 dega — same input (6) par alag alag result!
            
        Case B: External / Mutable State Par Depend Karna: Agar function kisi aisi value ko padh raha hai jo bahar kahin aur badal sakti hai, toh same input dene par bhi result badal sakta hai—isliye wo pure nahi rehta.
            Ex: let tax = 10;
                function addTax(n) {
                  return n + tax;
                }
                console.log(addTax(100)); // 110
                tax = 20;               
                console.log(addTax(100)); // 120 — same input (100), alag output

        Q:  let bonus = 10;
            function finalScore(base, extra) {
              bonus = bonus + extra;
              return base + bonus;
            }
            console.log(finalScore(50, 5));
            console.log(finalScore(50, 5));







