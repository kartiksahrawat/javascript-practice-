Step 0: Object Kya Hai & Kyun Chahiye
    => Object JavaScript mein key-value pairs ka collection hai.
    => Ex:  let obj = {
                name: "Kartik",
                age: 20,
                active: true
            };

Step 1: Object Creation, Reading & Writing
    A. Creating & Reading (Dot . vs. Bracket []): 
        => Dot notation (obj.key): Jab key fixed aur valid identifier ho (spaces, hyphens, ya numbers se start na ho).
        => Bracket notation (obj[key]): Jab key dynamic variable mein ho, string expression ho, ya special characters ("first-name") wali ho.
        Ex: let user = {
              name: "Kartik",
              "first-role": "dev"
            };

            let prop = "name";

            console.log(user.name);           // Kartik
            console.log(user["first-role"]);  // dev
            console.log(user[prop]);          // Kartik 
            console.log(user.first-role);     // error: role is not defined 
        
    B. Adding, Updating & Deleting Properties
        => Nayi ya existing key par "=" assign karne se property add ya overwrite ho jaati hai.
        => "delete obj.key" se own property remove hoti hai; agar key exist nahi karti toh bhi error nahi aata (true return karta hai).
        Ex: let item = {
              title: "JS Notes",
              price: 250
            };

            item.stock = 12;    // adding
            item.price = 300;   // updating
            delete item.title;  // deleting

            console.log(item);  // { price: 300, stock: 12 }
    
    C. Existence Checks {Object.hasOwn() vs. in}
        => Object.hasOwn(obj, key): Sirf object ki apni (own) property check karta hai.
        => key in obj: Own property ke saath-saath prototype chain ki inherited properties bhi check karta hai (jaise "toString" in obj true dega). //~~~~~~~~~~~ isko baad me cover krna hai ~~~~~~~~~~~
        Ex: let cfg = {
              mode: "dark"
            };

            console.log(Object.hasOwn(cfg, "mode"));        // true
            console.log(Object.hasOwn(cfg, "toString"));    // ~~~~~~~~~~~~~~~~~~~~~ baad me cover krna hai ~~~~~~~~~~~~~~~~~~~~~
            console.log("toString" in cfg);                 // ~~~~~~~~~~~~~~~~~~~~~ baad me cover krna hai ~~~~~~~~~~~~~~~~~~~~~   

Step 2: Reference Semantics (Mutation, Rebinding & Equality)
    => Objects bhi arrays ki tarah by reference store hote hain. Variable ke andar object ki value nahi, balki memory address (reference) rakha hota hai.

    A. Shared Reference & Mutation: Jab do variables ek hi object ko point karte hain, toh ek ke through property badalne par doosre mein bhi wahi change dikhta hai.
        Ex: let userA = { name: "Kartik", role: "dev" };
            let userB = userA;
            userB.role = "lead";
            console.log(userA.role);  // lead
            console.log(userB.role);  // lead
    
    B. Equality Trap (===): === do objects ke andar ke fields compare nahi karta—sirf ye check karta hai ki dono same reference ko point karte hain ya nahi.    
        Ex: let obj1 = { score: 10 };
            let obj2 = { score: 10 };
            let obj3 = obj1;
            console.log(obj1 === obj2);  // false
            console.log(obj1 === obj3);  // true

    3. "const" Object: Mutation Allowed, Rebinding Blocked: "const" sirf variable ke reference binding ko lock karta hai—object ke andar ki properties mutate karna allowed hai.
        Ex: const cfg = { theme: "dark" };
            cfg = { theme: "light" }    
            console.log(cfg.theme);  // TypeError: Assignment to constant variable.

        Ex: let cfg = { theme: "dark" };
            cfg = { theme: "light" }    
            console.log(cfg.theme);  // light

        Ex: const cfg = { theme: "dark" };
            cfg.theme = "light";      
            console.log(cfg.theme);  // light 

Step 3: Dynamic & Computed Keys
    A. Variable Se Key Banana ([key]):
        Ex: let field = "email";
            let val = "a@b.com";

            let form = {
              [field]: val
            };

            console.log(form.email);  // a@b.com
        
    B. Ek Hi Function Se Alag-Alag Field Update Karna
        B.i. Function se update krna
            Ex: function setField(obj, key, val) {
                  return { ...obj, [key]: val };
                }

                let scores = { aman: 10, riya: 20 };

                scores = setField(scores, "aman", 35);
                scores = setField(scores, "riya", 50);

                console.log(scores); // { aman: 35, riya: 50 }
        
        B.ii. Naya Key Add Karna
            Ex: function setField(obj, key, val) {
                  return { ...obj, [key]: val };
                }

                let cart = { qty: 1 };
                cart = setField(cart, "coupon", "SAVE10");

                console.log(cart); // { qty: 1, coupon: "SAVE10" }

    C. Numbers As Keys: Object mein agar number ko key banate hai (jaise { 1: "a" }), toh JS usse string "1" bana deta hai—lekin normal lookup mein farq nahi padta.
        Ex: let mapObj = { 1: "one" };
            console.log(mapObj[1]);
            console.log(mapObj["1"]);

Step 4: Iteration & Object-to-Array Conversions
Objects arrays ki tarah for...of ya .map() directly support nahi karte—isliye industry mein sabse common tareeka hai object ko pehle array mein convert karna, aur phir normal array methods (map, filter, forEach) chalana.
    A. Object.keys(), Object.values(), Object.entries(): Ye teeno object ki own properties ka array return karte hain:
        => Object.keys(obj) -> sirf keys ka array.
        => Object.values(obj) -> sirf values ka array.
        => Object.entries(obj) -> [key, value] pairs ka array (sabse zyada use hota hai). 
            Ex: let prices = {
                  js: 500,
                  css: 300,
                  html: 200
                };

                let keys = Object.keys(prices);
                let vals = Object.values(prices);
                let pairs = Object.entries(prices);
                 
                console.log(keys);   // ['js', 'css', 'html']
                console.log(vals);   // [500, 300, 200]
                console.log(pairs);  // [["js", 500], ["css", 300], ["html", 200]]
    
    B. Object.entries() + Destructuring: 












