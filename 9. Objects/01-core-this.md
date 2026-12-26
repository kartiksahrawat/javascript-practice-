Phase 1 — Object Fundamentals:
Topic 1 — Object Creation, Properties & Methods:
    A. Concept Breakdown: JavaScript mein Object key-value pairs ka collection hota hai (jahan keys usually strings ya Symbol hoti hain aur values kuch bhi: primitive, array, function, ya nested object).
        => Properties: Data hold karne wale key-value pairs (name: "Kartik").
        => Methods: Woh properties jinki value ek function ho (greet() { ... }).
        => Real-world use case: API responses, user profiles, config objects, state management.
        Ex: const student = {
              name: "Kartik",
              age: 20,
              city: "Gudgama"
            };
            
            console.log(student);  // { name: 'Kartik', age: 20, city: 'Gudgama' }

        Ex: const subject = "JavaScript";
            const marks = 92;

            const report = {
              subject,
              marks,
              showInfo: function () {
                console.log("Report ready");
              }
            };

            report.showInfo();  // Report ready 

Topic 2: Dot vs Bracket Notation:
    A. Concept Breakdown: Object ki kisi property ko read karne ke do main tareeke hain:
        => Dot notation (obj.prop): Jab property ka naam pehle se pata ho aur valid identifier ho (no spaces, no hyphens, starts with letter or _ or $).
        => Bracket notation (obj["prop"] ya obj[keyVar]): Jab property ka naam dynamic ho (kisi variable mein stored ho), ya key mein spaces/hyphens/numbers ho.
        Ex: const user = {
              name: "Kartik",
              age: 20
            };

            console.log(user.name);      // "Kartik"
            console.log(user["age"]);    // 20
            console.log(user[age]);      // age is not defined 

        Ex: const config = {
              "api-key": "xyz123",
              "user name": "kartik_dev"
            };

            console.log(config["api-key"]);    // "xyz123"
            console.log(config["user name"]);  // "kartik_dev"
            console.log(config.api-key)        // SyntaxError

        Ex: const scores = {
              math: [80, 90, 85],
              java: [75, 88, 92]
            };

            const subjectKey = "math";
            console.log(scores[subjectKey]);     // [80, 90, 85]
            console.log(scores.subjectKey);      // undefined: 
            console.log(scores[subjectKey][1]);  // 90
            console.log(scores.subjectKey[1]);   // Cannot read properties of undefined (reading '1')
            console.log(scores.math);            // [80, 90, 85]

        Ex: const playlist = {
              title: "Study Beats",
              songs: ["Lo-Fi 1", "Synth Wave"]
            };

            function addSong(targetPlaylist, songName) {
              targetPlaylist.songs.push(songName);
            }

            addSong(playlist, "Rain Ambience");
            console.log(playlist.songs); // ["Lo-Fi 1", "Synth Wave", "Rain Ambience"]
            console.log(playlist);       // { title: 'Study Beats', songs: [ 'Lo-Fi 1', 'Synth Wave', 'Rain Ambience' ] }

        Ex: const actions = {
              double: function (n) {
                return n * 2;
              },
              square: function (n) {
                return n * n;
              }
            };

            function runAction(actionName, value) {
              const fn = actions[actionName];
              if (!fn) {
                return null;
              }
              return fn(value);
            }

            console.log(runAction("double", 6)); // 12
            console.log(runAction("square", 6)); // 36
            console.log(runAction("cube", 6));   // null

            NOTE: esle ka use nii kiya why?
                =>  Jab if (!fn) true hota hai, toh return null; chalte hi runAction function exit ho jaata hai — iske baad ki koi bhi line execute hi nahi hoti. Aur jab if (!fn) false hota hai, toh if block skip ho jaata hai aur seedha next line return fn(value); chal jaati hai.
                Isliye else likhna zaroori nahi hota.
                Developers is pattern ko early return (ya guard clause) kehte hain — pehle error/missing case handle karke bahar nikal jao, phir main logic seedha neeche likho. Code padhne mein simple aur flat lagta hai.
            
Topic 3: Adding, Updating & Deleting Properties:
    A. Concept Breakdown: JavaScript objects mutable hote hain — matlab unko banane ke baad bhi unke andar ki properties ko change kar sakte ho: 
        => add bhi kar skte hai new property ko        
        => existing prop. ko update bhi kar skte hai
        => delete: 'delete obj.key' ya 'delete obj["key"]' se property object se poori tarah remove ho jaati hai. (Note: 'obj.key = undefined' karne se key delete nahi hoti, sirf uski value undefined hoti hai.)
        Ex: const user = {
              name: "Kartik",
              age: 20
              sex: "male"
            };
            user.city = "Gudgama";   // Adding (new key)
            user.age = 21;          // Updating (existing key)
            delete user.sex;        // Delete (remove key)
            console.log(user);      // { name: "Kartik", age: 21, city: "male" }

        Ex: const product = {
              title: "Keyboard",
              price: 1500,
              review: "mere lund ka keyboard hai bc"
            };
            product["in stock"] = true;   // Space ya hyphen wali key add karna

            const field = "price";        // Variable ki help se update karna
            product[field] = 1200;

            delete product["review"];     // Bracket notation se delete karna

            console.log(product); // { title: "Keyboard", price: 1200, 'in stock': true }

        Ex: const student = {
              name: "Kartik",
              scores: {
                math: 85,
                js: 90,
                bodyCount: 0
              },
              skills: ["HTML", "CSS"]
            };

            // Nested object mein add & update
            student.scores.java = 88;
            student.scores.math = 92;

            // Array mein item add (push)
            student.skills.push("JavaScript");

            // Nested property delete
            delete student.scores.bodyCount;

            console.log(student);   // { name: "Kartik", scores: { math: 92, js: 90, java: 88 }, skills: ["HTML", "CSS", "JavaScript"] }

        Ex: const cart = {
              apple: 2,
              banana: 5
            };

            function updateCart(cartObj, item, qty) {
              if (qty <= 0) {
                delete cartObj[item];
                return cartObj;
              }
              cartObj[item] = qty;
              return cartObj;
            }

            updateCart(cart, "mango", 3);   // mango: 3 (Add)   
            updateCart(cart, "apple", 4);   // apple: 4 (Update)
            updateCart(cart, "banana", 0);  // banana removed (Delete)

            console.log(cart); // { apple: 4, mango: 3 }

            NOTE: => delete user.age; → key aur value dono hat jaati hain ({ name: "Kartik" }).
                  => user.age = undefined; → key abhi bhi object ke andar rehti hai ({ name: "Kartik", age: undefined }).

Topic 4: Dynamic & Computed Property Keys: 
    A. Concept Breakdown: Jab tum object banate waqt hi square brackets [...] ke andar expression ya variable likhte ho, toh use Computed Property Name kehte hain.
        => Normal key: { role: "admin" } → key literal "role" hoti hai.
        => Computed key: { [keyName]: "admin" } → pehle keyName evaluate hota hai (jaise "userRole"), phir woh key banti hai.
        => Dynamic update: Object banne ke baad obj[dynamicKey] = value se bhi dynamic keys add/update hoti hain.

        Ex: const propName = "city";  
            const user = {
              name: "Kartik",
              [propName]: "Gudgama"  // (Variable se key banana)
            };
            console.log(user); // { name: "Kartik", city: "Gudgama" }

        Ex: const prefix = "user";
            const id = 101;

            const record = {
              [prefix + "_id"]: id,      // String concatenation
              ["is_" + "active"]: true   // String concatenation
            };
            
            console.log(record); // { user_id: 101, is_active: true }

        Ex: function makeEntry(field, value, unit) {   // Function se computed keys wala object return karna
              return {
                [field]: value,
                [field + "_unit"]: unit
              };
            }
            
            const weightEntry = makeEntry("weight", 100, "kg");
            console.log(weightEntry); // { weight: 100, weight_unit: "kg" }
        
        Ex: const pairs = [
              ["js", "JavaScript"],
              ["html", "HTML"],
              ["css", "CSS"]
            ];

            function buildDic(entries) {
              const dic = {};
              for (let i = 0; i < entries.length; i++) {
                const key = entries[i][0];
                const value = entries[i][1];
                dic[key] = value;
              }
              return dic;
            }

            const techDic = buildDic(pairs);
            console.log(techDic); // { js: "JavaScript", html: "HTML", css: "CSS" }

Topic 5: in vs Object.hasOwn():
    A. Concept Breakdown: Jab check karna ho ki kisi object mein koi property exist karti hai ya nahi, toh do common tareeke hain:
        => "key in obj": Check karta hai ki key object mein hai ya uske prototype chain se inherited hai (jaise toString).
        => "Object.hasOwn(obj, "key")": Check karta hai ki key sirf isi object ki apni (own) property hai — inherited properties ko ignore karta hai.
    Ex: const user = {
          name: "Kartik",
          age: 20
        };

        console.log("name" in user);                  // true
        console.log(Object.hasOwn(user, "name"));     // true
        console.log("city" in user);                  // false
        console.log(Object.hasOwn(user, "city"));     // false

    Ex: const item = {
          price: 500
        };

        console.log("toString" in item);               // true (inherited from Object prototype)
        console.log(Object.hasOwn(item, "toString"));  // false (apni property nahi hai)
        NOTE: 
            a. toString ek built-in method (function) hai jo kisi cheez ko string mein convert karne ke kaam aata hai. Jaise:
                Ex: const num = 500;
                    console.log(num.toString()); // "500"
            b. "Inherited from Object prototype" ka simple matlab
                Jab tum { price: 500 } likhte ho, toh JavaScript us object ke peeche ek backup/parent box (jise Object prototype kehte hain) automatically link kar deta hai.
                    => Apni (own) property: Jo tumne khud item ke andar likhi — yahan sirf price.
                    => Inherited (backup) property: Jo item ke andar likhi nahi hai, par backup box (Object.prototype) mein pehle se rakhi hai — jaise toString.
                Ex: const item = { price: 500 };
                    console.log("toString" in item);                // true  -> apna box + backup box dono check karta hai
                    console.log(Object.hasOwn(item, "toString"));   // false -> sirf apna box check karta hai
                    console.log(item.toString());                   // "[object Object]" -> backup box se mil gaya

    Ex: const form = {
          email: undefined
        };

        console.log(form.email !== undefined);        // false (confusing!)
        console.log("email" in form);                 // true
        console.log(Object.hasOwn(form, "email"));    // true

    Ex: function copyOwnFields(target, source, keys) {
          for (let i = 0; i < keys.length; i++) {
            const key = keys[i];
            if (Object.hasOwn(source, key)) {
              target[key] = source[key];
            }
          }
          return target;
        }

        const profile = { name: "Kartik" };
        const patch = { name: "Kartik S.", age: 20 };

        console.log(copyOwnFields(profile, patch, ["name", "age", "toString"]));
        // { name: "Kartik S.", age: 20 }
        CHRONOLOGY:-   
            a. copyOwnFields function create hua — teen parameters ke saath: target, source, aur keys. (Abhi sirf declare hua hai, run nahi hua.)
            b. profile object create hua: { name: "Kartik" }.
            c. patch object create hua: { name: "Kartik S.", age: 20 }.
            d. console.log(copyOwnFields(...)) wali line chali:
                d.i. Pehle inner call copyOwnFields(profile, patch, ["name", "age", "toString"]) invoke hua.
                d.ii. Parameter mapping:
                    => target = profile ({ name: "Kartik" })
                    => source = patch ({ name: "Kartik S.", age: 20 })
                    => keys = ["name", "age", "toString"]
            e. for loop start hua (i = 0, keys.length = 3):
                e.i. Iteration 1 (i = 0):
                    => key = keys[0] → "name"
                    => Object.hasOwn(source, "name") check hua → true (kyunki patch ke paas "name" apni property hai).
                    => target["name"] = source["name"] → profile.name update hokar "Kartik S." ho gaya.
                e.ii. Iteration 2 (i = 1):
                    => key = keys[1] → "age"
                    => Object.hasOwn(source, "age") check hua → true (kyunki patch ke paas "age" apni property hai).
                    => target["age"] = source["age"] → profile mein nayi property age: 20 add ho gayi.
                e.iii. Iteration 3 (i = 2):
                    => key = keys[2] → "toString"
                    => Object.hasOwn(source, "toString") check hua → false (kyunki toString inherited hai, patch ki apni property nahi hai).
                    => if block skip ho gaya — target mein kuch add nahi hua.
            f. Loop khatam (i = 3, condition 3 < 3 false).
            g. return target; chala → updated profile object ({ name: "Kartik S.", age: 20 }) return hua.
            h. console.log(...) ne output print kiya: { name: "Kartik S.", age: 20 }.
            NOTES:
                => in = "kya yeh key yahan ya iske backup mein mil sakti hai?"
                => Object.hasOwn() = "kya yeh key isi object ke andar khud likhi hui hai?"

Topic 6: Reference Semantics, Mutation & Reassignment:
    A. Concept Breakdown: JavaScript mein primitives(numbers, strings, booleans) value se store hote hain, jabki objects aur arrays reference (memory address) se store hote hain.
        => Reference Semantics: Jab tum const b = a; likhte ho, toh naya object nahi banta — dono variables same object ko point karte hain.
        => Mutation: Usi shared object ke andar ki property badalna (b.name = "Changed"). Kyunki dono same address dekh rahe hain, a mein bhi change dikhega.
        => Reassignment: Variable ka reference kisi naye object pe point kar dena (b = { name: "New" }). Isse a affect nahi hota.
        NOTE:
        const a = { name: "Kartik" }   ──▶  [ Memory Box #1: { name: "Kartik" } ]
        const b = a                    ──▶  (same Memory Box #1)

        b.name = "Riya"                ──▶  Memory Box #1 ab { name: "Riya" } hai (a bhi affected)
        b = { name: "Aman" }           ──▶  b ab [ Memory Box #2: { name: "Aman" } ] pe gaya (a safe haii)
    
    Ex: const userA = { name: "Kartik" };
        const userB = userA;      // same reference

        userB.name = "Kartik S."; // mutation
        console.log(userA.name);  // "Kartik S."

        let temp = userA;
        temp = { name: "Other" }; // reassignment (nayi box)
        console.log(userA.name);  // "Kartik S." (still unchanged)

    Ex: function setRole(person, roleName) {
          person.role = roleName; // mutates original object
        }

        const member = { name: "Kartik" };
        setRole(member, "daddy");

        console.log(member); // { name: "Kartik", role: "daddy" }

    Ex: const squad = {
          players: ["Kartik", "Vihana"]
        };

        const backupList = squad.players; // same array reference
        backupList.push("Love");

        console.log(squad.players); // ["Kartik", "Vihana", "Love"]


    Ex: function tryReplace(obj) {
          obj = { reset: true }; // sirf local parameter `obj` ka reference badla
        }

        function mutateInstead(obj) {
          obj.reset = true; // original object ke andar property daali
        }

        const state = { count: 5 };
        tryReplace(state);
        console.log(state); // { count: 5 }

        mutateInstead(state);
        console.log(state); // { count: 5, reset: true }
        CHRONOLOGY:
        a. tryReplace aur mutateInstead functions declare hue.
        b. state object bana Box #1 mein: { count: 5 }.
        c. tryReplace(state) call hua:
            => Parameter obj ko Box #1 ka reference mila (obj → Box #1).
            => Andar obj = { reset: true }; chala → naya Box #2 bana, aur obj ab Box #2 ko point karne laga (state abhi bhi Box #1 pe hi hai).
            => Function khatam → obj gayab, Box #1 untouched.
        d. console.log(state) ne Box #1 print kiya: { count: 5 }.
        e. mutateInstead(state) call hua:
            => Parameter obj ko Box #1 ka reference mila (obj → Box #1).
            => Andar obj.reset = true; chala → Box #1 ke andar property add ho gayi.
        f. console.log(state) ne Box #1 print kiya: { count: 5, reset: true }.

Topic 7: Object Equality (===) & const Objects: 
    A. Concept Breakdown: 
        => Object Equality (===): Objects content se nahi, reference (memory address) se compare hote hain. Do alag { x: 1 } literals likhne par dono alag boxes bante hain, isliye === false deta hai.
        => const Objects: const ka matlab reassignment lock hai (user = ... error dega), mutation lock nahi (user.age = 21 bilkul allowed hai).
        NOTE: const a = { x: 1 }   ──▶  Box #1
              const b = { x: 1 }   ──▶  Box #2     (a === b  →  false)
              const c = a          ──▶  Box #1     (a === c  →  true)

    Ex: const obj1 = { name: "Kartik" };
        const obj2 = { name: "Kartik" };
        const obj3 = obj1;

        console.log(obj1 === obj2); // false (alag memory boxes)
        console.log(obj1 === obj3); // true  (same memory box)

    Ex: const profile = { city: "Gudgama" };
        profile.city = "Delhi";        // allowed (mutation)
        console.log(profile.city);     // "Delhi"

        profile = { city: "Mumbai" };  // TypeError: Assignment to constant variable

    Ex: const team = {
          members: ["Kartik", "Vihana"]
        };

        const refMembers = team.members;
        const freshMembers = ["Kartik", "Vihana"];

        console.log(team.members === refMembers);   // true because same reference select hua hai 
        console.log(team.members === freshMembers); // false because new reference create hua hai 

    Ex: function syncIfSameRef(currentState, nextState) {
          if (currentState === nextState) {
            currentState.synced = true;
            return "Already same reference, marked synced";
          }
          return "Different references, skipped mutation";
        }

        const stateA = { synced: false };
        const stateB = stateA;
        const stateC = { synced: false };

        console.log(syncIfSameRef(stateA, stateB)); // "Already same reference, marked synced"
        console.log(syncIfSameRef(stateA, stateC)); // "Different references, skipped mutation"

Topic 8: Object.keys(), Object.values(), Object.entries():
    A. Concept Breakdown:
        => Object.keys(obj): Keys ka array → ["name", "age"]
        => Object.values(obj): Values ka array → ["Kartik", 20]
        => Object.entries(obj): [key, value] pairs ka nested array → [["name", "Kartik"], ["age", 20]]

    Ex: const user = {
          name: "Kartik",
          age: 20
        };

        console.log(Object.keys(user));    // ["name", "age"]
        console.log(Object.values(user));  // ["Kartik", 20]
        console.log(Object.entries(user)); // [["name", "Kartik"], ["age", 20]]

    Ex: const prices = {
          tea: 20,
          coffee: 50,
          sandwich: 80
        };

        const keys = Object.keys(prices);
        let total = 0;

        for (let i = 0; i < keys.length; i++) {
          const itemName = keys[i];
          total = total + prices[itemName];
        }

        console.log(total); // 150

    Ex: const stock = {
          keyboard: 4,
          mouse: 0,
          monitor: 2
        };

        const entries = Object.entries(stock);
        const outOfStock = [];

        for (let i = 0; i < entries.length; i++) {
          const pair = entries[i];
          const item = pair[0];
          const qty = pair[1];

          if (qty === 0) {
            outOfStock.push(item);
          }
        }

        console.log(outOfStock); // ["mouse"]

    Ex: function summarizeScores(scoreObj) {
      const subjects = Object.keys(scoreObj);
      const values = Object.values(scoreObj);
      let sum = 0;
    
      for (let i = 0; i < values.length; i++) {
        sum = sum + values[i];
      }
    
      return {
        count: subjects.length,
        total: sum
      };
    }
    
    const marks = { math: 85, java: 90, cn: 80 };
    console.log(summarizeScores(marks)); // { count: 3, total: 255 }

Topic 9: Object.fromEntries():
    A. Concept Breakdown: Object.fromEntries() bilkul Object.entries() ka ulta hai.
        => Object.entries(obj) → Object se [key, value] pairs ka array banata hai.
        => Object.fromEntries(entries) → [key, value] pairs ke array se wapas ek naya Object banata hai.
        NOTE: 
        # Object  ──(Object.entries)     ────▶  [["a", 1], ["b", 2]]
        # Array   ──(Object.fromEntries) ────▶  { a: 1, b: 2 }
    
    Ex: const pairs = [
          ["name", "Kartik"],
          ["age", 20]
        ];
        
        const user = Object.fromEntries(pairs);
        console.log(user); // { name: "Kartik", age: 20 }

    Ex: const original = { city: "Gudgama", college: "Chutiya" };

        const entries = Object.entries(original);
        const rebuilt = Object.fromEntries(entries);
        
        console.log(rebuilt);               // { city: "Gudgama", college: "Chutiya" }
        console.log(original === rebuilt);  // false (naya object reference)

    Ex: const rawEntries = [
          ["name", "Kartik"],
          ["secret", "hide_me"],
          ["role", "student"]
        ];

        const safeEntries = [];
        for (let i = 0; i < rawEntries.length; i++) {
          const key = rawEntries[i][0];
          if (key !== "secret") {
            safeEntries.push(rawEntries[i]);
          }
        }

        const safeUser = Object.fromEntries(safeEntries);
        console.log(safeUser); // { name: "Kartik", role: "student" }

    Ex: function applyDiscount(priceObj, discountAmount) {
          const entries = Object.entries(priceObj);
          const updatedEntries = [];

          for (let i = 0; i < entries.length; i++) {
            const item = entries[i][0];
            const price = entries[i][1];
            updatedEntries.push([item, price - discountAmount]);
          }

          return Object.fromEntries(updatedEntries);
        }

        const prices = { tea: 20, coffee: 50 };
        console.log(applyDiscount(prices, 5));  // { tea: 15, coffee: 45 }
        console.log(prices);                    // { tea: 20, coffee: 50 } (original safe)

Topic 10: for...in & Inherited Properties:
  A. Concept Breakdown: for...in ek loop hai jo object ki enumerable keys ke upar iterate karta hai — lekin iski ek khaas (aur tricky) baat hai:
    => Apni + Inherited: Agar object ke prototype chain mein koi enumerable property hai, toh for...in usko bhi pick kar sakta hai.
    => Order: Keys ko index/string order mein deta hai (exact order pe blind rely mat karo).
    => Safe guard: Normal objects ke saath Object.hasOwn(obj, key) lagakar sirf own properties filter karna best practice hai.

  Ex: const user = {
        name: "Kartik",
        age: 20,
        city: "Gudgama"
      };

      for (const key in user) {
        console.log(key, "=>", user[key]);
      }
      // name => Kartik
      // age => 20
      // city => Gudgama

  Ex: const scores = {
        math: 85,
        java: 90
      };

      for (const subject in scores) {
        if (Object.hasOwn(scores, subject)) {
          console.log(subject,":", scores[subject]);
        }
      }
      // math : 85
      // java : 90

  Ex: function collectOwnStrings(obj) {
        const result = {};

        for (const key in obj) {
          if (Object.hasOwn(obj, key)) {
            const value = obj[key];
            if (typeof value === "string") {
              result[key] = value;
            }
          }
        }

        return result;
      }

      const profile = {
        name: "Kartik",
        age: 20,
        college: "MDU",
        active: true
      };

      console.log(collectOwnStrings(profile));
      // { name: "Kartik", college: "MDU" }


  Ex: const baseConfig = {
        retries: 3
      };

      const appConfig = Object.create(baseConfig);
      appConfig.timeout = 5000;

      const allKeys = [];
      const ownKeys = [];

      for (const key in appConfig) {
        allKeys.push(key);
        if (Object.hasOwn(appConfig, key)) {
          ownKeys.push(key);
        }
      }

      console.log(allKeys); // ["timeout", "retries"] (retries inherited hai)
      console.log(ownKeys); // ["timeout"]

Topic 11: Object Destructuring (Basics & Renaming):
  A. Concept Breakdown: Object destructuring ek shorthand syntax hai jisse tum object ki properties ko directly variables mein nikaal sakte ho — bina har baar obj.key likhe.
    => Basic extraction: const { name, age } = user; → name aur age naam ke variables ban jaate hain.
    => Renaming (alias): const { name: userName } = user; → user.name ki value userName variable mein aati hai (name naam ka variable nahi banta).

  Ex: const user = {
        name: "Kartik",
        age: 20
      };

      const { name, age } = user;
      console.log(name);   // "Kartik"
      console.log(age);    // 20

  Ex: const apiResponse = {
        id: 42,
        status: "ok"
      };

      const { id: orderId, status: orderStatus } = apiResponse;
      console.log(orderId);     // 42
      console.log(orderStatus); // "ok"

  Ex: const student = {
        name: "Kartik",
        address: {
          city: "Gudgama",
          pin: 124001
        }
      };

      const {name: studentName, address: { city: homeCity, pin: fex } } = student;

      console.log(studentName); // "Kartik"
      console.log(homeCity);    // "Gudgama"
      console.log(fex);         // 124001
    
  Ex: function formatTag({ title: label, count: total }) {
        return label + " (" + total + ")";
      }

      const stats = { title: "Commits", count: 95 };
      console.log(formatTag(stats)); // "Commits (95)"

Topic 12: Destructuring with Default Values:
  A. Concept Breakdown: Jab destructuring karte waqt koi key object mein missing ho ya uski value undefined ho, toh tum = ke saath ek default value set kar sakte ho.
    => Key missing ({ name: "Kartik" }) → default value use hogi.
    => Value is undefined ({ name: "Kartik", role: undefined }) → default value use hogi.
    => Value is null, 0, "", or false → default value use nahi hogi, kyunki woh values undefined nahi hain.
  
  Ex: const user = {
        name: "Kartik"
      };

      const { name, role = "student" } = user;
      console.log(name); // "Kartik"
      console.log(role); // "student"

  Ex: const settings = {
        retries: undefined,
        timeout: 0,
        debug: false,
        proxy: null
      };
      
      const {
        retries = 3,
        timeout = 5000,
        debug = true,
        proxy = "default-proxy"
      } = settings;
      
      console.log(retries); // 3 (undefined tha, isliye default)
      console.log(timeout); // 0 (0 defined hai, default nahi)
      console.log(debug);   // false (false defined hai, default nahi)
      console.log(proxy);   // null (null defined hai, default nahi)
      NOTE: values update kyu nii hui: Kyunki destructuring ek read/extract operation hai, settings object ko mutate/update karne ka tareeka nahi hai.

  Ex: const payload = {
        user_name: "Kartik"
      };

      const {
        user_name: displayName = "Guest",
        theme: uiTheme = "dark"
      } = payload;

      console.log(displayName); // "Kartik"
      console.log(uiTheme);     // "dark"

  Ex: function getCity(profile) {
        const { address: { city = "Unknown" } = {} } = profile;
        return city;
      }

      console.log(getCity({ address: { city: "Gudgama" } })); // "Gudgama"
      console.log(getCity({}));                              // "Unknown"

Topic 13: Object Rest & Spread (...)
  A. Concept Breakdown: Dono jagah '...' hi likha jaata hai, lekin kaam ulta hota hai:
    => Spread (...obj — unpack/copy): Kisi existing object ki own enumerable properties ko copy karna naye object ke andar.    
    => Rest (const { a, ...rest } = obj; — pack): Destructuring ke baad bachi hui properties ko ek naye object mein collect karna.

  Ex: const user = {
        name: "Kartik",
        age: 20
      };

      const copy = { ...user };  // shallow copy
      copy.age = 21;

      console.log(user.age); // 20 (original safe)
      console.log(copy.age); // 21

  Ex: const defaults = { theme: "light", retries: 3 };
      const overrides = { retries: 5 };
      const finalConfig = { ...defaults, ...overrides };
      console.log(finalConfig);   // { theme: "light", retries: 5 }

  Ex: const record = {
        id: 101,
        passwordHash: "xyz_secret",
        name: "Kartik",
        role: "student"
      };

      const { passwordHash, ...publicProfile } = record;
      console.log(publicProfile); // { id: 101, name: "Kartik", role: "student" }

  Ex: function patchEntity(entity, updates) {
        return {
          ...entity,
          ...updates
        };
      }
                          
      const player = { name: "Kartik", level: 1, stamina: 100 };
      const nextPlayer = patchEntity(player, { level: 2 });

      console.log(nextPlayer);               // { name: "Kartik", level: 2, stamina: 100 }
      console.log(player === nextPlayer);    // false



Phase 2 — Advanced Object Manipulation:
Topic 14: Shallow Copy vs Deep Copy:
  A. Concept Breakdown: Copy banate waqt do levels hote hain:
    => Shallow Copy: Top-level properties naye object mein copy hoti hain, lekin nested objects/arrays ka reference shared rehta hai. 'Object.assign(target, ...sources)' aur '{ ...obj }' dono shallow copy karte hain.
    => Deep Copy: Poore object + har nested object/array ka bilkul naya clone banta hai. structuredClone(obj) modern JS ka built-in deep copy tool hai.
    NOTE:
    Shallow Copy (Object.assign / ...):
      outer box  ──▶ NEW box
      inner box  ──▶ SAME box (shared reference)

    Deep Copy (structuredClone):
      outer box  ──▶ NEW box
      inner box  ──▶ NEW box (completely isolated)

  Ex: const baseUser = { name: "Kartik", role: "student" };
      const copyUser = Object.assign({}, baseUser);

      copyUser.role = "mentor";

      console.log(baseUser.role); // "student"
      console.log(copyUser.role); // "mentor"
      NOTE: outer properties new obj me copy hui hai that's why original me kuch modify niii hua.

  Ex: const profile = {
        name: "Kartik",
        meta: { city: "Gudgama" }
      };

      const shallow = Object.assign({}, profile);
      shallow.meta.city = "Delhi";
      shallow.name = "Vihana"

      console.log(profile.meta.city); // Delhi
      console.log(shallow.meta.city); // Delhi
      console.log(shallow.name);      // Vihana
      console.log(profile.name);      // Kartik 
      NOTE: outer prop. copy hui new object me but nested(inner) prop. ka reference copy hua and that's why original bhii modify hui.

  Ex: const state = {
        user: "Kartik",
        tags: ["js", "mdu"],
        config: { retries: 3 }
      };

      const deepC = structuredClone(state);
      deepC.tags.push("objects");
      deepC.config.retries = 10;

      console.log(state.tags);            // ["js", "mdu"]
      console.log(deepC.tags);            // ["js", "mdu", "objects"]
      console.log(state.config.retries);  // 3
      console.log(deepC.config.retries);  // 10

  Ex: function cloneAndMerge(target, patch) {
        const safeClone = structuredClone(target);
        return Object.assign(safeClone, patch);
      }

      const original = {
        id: 1,
        prefs: { theme: "dark" }
      };

      const next = cloneAndMerge(original, { id: 2 });

      console.log(original.id);           // 1
      console.log(original.prefs.theme);  // "dark"
      console.log(next.id);               // 2

Topic 15: Immutable Object Updates.
  A. Concept Breakdown: Immutable update ka matlab hai: original object ko bina change kiye, ek naya object return karna jisme sirf required change ho.
    => Mutation: user.role = "admin" (purana box badal gaya).
    => Immutable update: { ...user, role: "admin" } (purana box safe, naya box updated).

  Ex: const user = { name: "Kartik", level: 1 };
      const nextUser = { ...user, level: 2 };
      console.log(user.level);      // 1
      console.log(nextUser.level);  // 2

  Ex: const draft = { title: "JS Notes", temp: true, views: 10 };
      const { temp, ...cleanDraft } = draft; 
      console.log(draft.temp);        // true
      console.log(cleanDraft.temp);   // undefined
  
  Ex: const profile = {
        name: "Kartik",
        settings: { theme: "dark", alerts: true }
      };

      const updatedProfile = {
        ...profile,
        settings: {
          ...profile.settings,
          theme: "light"
        }
      };

      console.log(profile.settings.theme);        // "dark"
      console.log(updatedProfile.settings.theme); // "light"\

  Ex: function updateScore(player, delta) {
        return {
          ...player,
          score: player.score + delta
        };
      }

      const p1 = { name: "Kartik", score: 50 };
      const p2 = updateScore(p1, 25);

      console.log(p1.score);      // 50
      console.log(p2.score);      // 75
      console.log(p1 === p2);     // false

Topic 16: Object.freeze() & Object.seal(): 
  A. Concept Breakdown: Dono methods object pe lock lagate hain, par lock ki strength alag hoti hai:
    => Object.freeze(obj) (Strictest): Nayi key add nahi hogi, koi key delete nahi hogi, aur existing values bhi change nahi hongi.
    => Object.seal(obj) (Middle ground): Nayi key add nahi hogi aur koi key delete nahi hogi, lekin existing values update ho sakti hain.
        Action            | Normal obj | Object.seal() | Object.freeze()
        ------------------+------------+---------------+----------------
        Add new key       | Yes        | No            | No
        Delete key        | Yes        | No            | No
        Change value      | Yes        | Yes           | No
  
  Ex: const config = Object.freeze({
        env: "prod",
        retries: 3
      });

      config.retries = 10;   // ignored (strict mode mein TypeError)
      config.debug = true;   // ignored

      console.log(config);   // { env: "prod", retries: 3 }
    
  Ex: const player = Object.seal({
        name: "Kartik",
        score: 10
      });

      player.score = 25;    // updation allowed hai
      player.level = 2;     // adding new prop. is blocked
      delete player.name;   // deletion of prop. is also blocked

      console.log(player); // { name: "Kartik", score: 25 }
  
  Ex: const profile = Object.freeze({
        name: "Kartik",
        meta: { city: "Gudgama" }
      });
      
      profile.name = "Other";         // blocked
      profile.meta.city = "Delhi";    // ALLOWED! (freeze shallow hota hai)
      
      console.log(profile.meta.city); // "Delhi"

  Ex: function deepFreeze(obj) {
        Object.freeze(obj);

        const keys = Object.keys(obj);
        for (let i = 0; i < keys.length; i++) {
          const value = obj[keys[i]];
          if (typeof value === "object" && value !== null) {
            deepFreeze(value);
          }
        }

        return obj;
      }

      const lockedState = deepFreeze({
        user: "Kartik",
        settings: { theme: "dark" }
      });

      lockedState.settings.theme = "light";     // blocked
      console.log(lockedState.settings.theme);  // "dark"
      -------- isme confusion hai --------

Topic 17: Optional Chaining (?., ?.[], ?.())
  A. Concept Breakdown: Optional chaining (?.) ek safe-access operator hai jo nested objects, dynamic keys, ya methods pe kaam karta hai — bina null / undefined crash ke.
    => obj?.prop: Agar obj null ya undefined hai, toh error ke bajay undefined return karega.
    => obj?.[dynamicKey]: Dynamic/computed property access ke liye safe version.
    => obj?.method(): Agar method exist nahi karta (ya undefined hai), toh call skip karke undefined return karega.
  
  Ex: const user = {
        name: "Kartik"
      };

      console.log(user.address?.city); // undefined (no crash)

  Ex: const key = "theme";
      const config = null;

      console.log(config?.[key]); // undefined
  
  Ex: const logger = {
        info(msg) {
          console.log(msg);
        }
      };

      logger.info?.("Ready");    // "Ready"
      logger.debug?.("Hidden");  // undefined (no crash)

  Ex: function getPrimaryTag(response, index) {
        return response?.data?.tags?.[index];
      }

      console.log(getPrimaryTag({ data: { tags: ["js", "dom"] } }, 0));    // "js"
      console.log(getPrimaryTag({}, 0));                                   // undefined

Topic 18: Nullish Coalescing (??):
  A. Concept Breakdown: Nullish coalescing (??) ek fallback operator hai jo sirf null ya undefined aane par right-hand side ki default value return karta hai.
    => a ?? b → Agar a null ya undefined hai, toh b milega; warna a hi milega.
    => || se farq: || saari falsy values (0, "", false, NaN, null, undefined) pe fallback kar deta hai; ?? sirf nullish (null / undefined) pe fallback karta hai.

        Value      | ?? fallback? | || fallback?
        -----------+--------------+-------------
        undefined  | Yes          | Yes
        null       | Yes          | Yes
        0          | No (keeps 0) | Yes
        ""         | No (keeps "")| Yes
        false      | No (keeps f) | Yes
    
  Ex: const user = {
        name: "Kartik",
        nickname: null
      };

      const displayName = user.nickname ?? user.name;
      console.log(displayName); // "Kartik"
  
  Ex: const stats = {
        views: 0,
        bio: ""
      };

      console.log(stats.views || 100);      // 100 (0 bhi replace ho gaya)
      console.log(stats.views ?? 100);      // 0   (0 valid value hai, isliye safe)
      console.log(stats.bio ?? "No bio");   // ""
      NOTE: ||- Left side ko boolean (true ya false) mein check karo. Agar woh falsy nikla, toh right side wali backup value de do.
      => Falsy means? JS me kuch values false treat hoti hai: 0, "" (empty string), false, NaN, null, undefined
      => stats.views || 100 mein 100 kyun aaya?
        -> stats.views ki value 0 hai.
        -> || ne 0 ko falsy samjha (backup chahiye!).
        -> Isliye usne 0 ko chhod diya aur right side wala 100 return kar diya.

  Ex: const api = {
        meta: {
          pageSize: 0
        }
      };

      const limit = api?.meta?.pageSize ?? 20;
      const nextToken = api?.meta?.nextToken ?? "END";

      console.log(limit);       // 0
      console.log(nextToken);   // "END"

  Ex: function resolveTimeout(config) {
        const rawTimeout = config?.timeout;
        return rawTimeout ?? 3000;
      }

      console.log(resolveTimeout({ timeout: 0 }));      // 0
      console.log(resolveTimeout({ timeout: null }));   // 3000
      console.log(resolveTimeout({}));                  // 3000

      NOTE:
       => || ka problem yeh tha ki woh har falsy cheez (0, "", false, NaN, null, undefined) ko "khaali/missing" maan leta tha.
        Ex: const score = 0;
            console.log(score || 10); // 10  <-- galat! 0 bhi valid score ho sakta hai

       => Isliye ?? (Nullish Coalescing) aaya — sirf tab backup do jab value actually missing (undefined) ya empty (null) ho:
        Ex: const score = 0;
            console.log(score ?? 10); // 0   <-- sahi! 0 ko bachaya


Topic 19: Nullish Assignment (??=): 
  A. Concept Breakdown: Ye '??=' Nullish Coalescing ka short hand hai── Agar dabba khali (null/undefined) hai toh bhar de, warna chhed mat
    NOTE: 
    obj.key = null/undefined  ──▶  obj.key = value  (mutates obj)
    obj.key = 0 / "" / false  ──▶  no change        (kept as-is)
  
  Ex: const user = {
        name: "Kartik",
        nickname: null
      };

      user.name ??= "Anonymous";
      user.nickname ??= "Guest";

      console.log(user.name);     // "Kartik"
      console.log(user.nickname); // "Guest"

  Ex: const settings = {
        retries: 0,
        debug: false,
        timeout: undefined
      };

      settings.retries ??= 3;
      settings.debug ??= true;
      settings.timeout ??= 5000;

      console.log(settings);
      // { retries: 0, debug: false, timeout: 5000 }

  Ex: const state = {};
      state.meta ??= {};
      state.meta.source ??= "local";
      console.log(state); // { meta: { source: "local" } }
      ---------------- still a doubt ----------------

  Ex: function hydrateConfig(config) {
        config.retries ??= 3;
        config.cache ??= {};
        config.cache.ttl ??= 60;
        return config;
      }

      const cfg = { retries: 0, cache: null };
      console.log(hydrateConfig(cfg));
      // { retries: 0, cache: { ttl: 60 } }
      ---------------- still a doubt ----------------

Topic 20: JSON.stringify() & JSON.parse():
  A. Concept Breakdown: JSON(JavaScript Object Notation) ek text format hai jo APIs, files, aur storage ke liye use hota hai:
    => JSON.stringify(obj): JS object ko JSON string (text) mein convert karta hai.
    => JSON.parse(jsonText): JSON string ko wapas naya JS object mein convert karta hai.

  Ex: const user = { name: "Kartik", role: "student" };

      const text = JSON.stringify(user);
      console.log(text);                // '{"name":"Kartik","role":"student"}'
      console.log(typeof text);         // "string"

      const parsed = JSON.parse(text);
      console.log(parsed.name);         // "Kartik"

  Ex: const payload = {
        id: 101,
        meta: { city: "Gudgama", active: true }
      };
      
      const raw = JSON.stringify(payload);
      console.log(raw);  // {"id":101,"meta":{"city":"Gudgama","active":true}}

      const restored = JSON.parse(raw);
      console.log(restored);  // { id: 101, meta: { city: 'Gudgama', active: true } } 

      restored.meta.city = "Delhi"
      console.log(restored.meta.city);  // Delhi
      console.log(payload.meta.city);   // Gudgama

  Ex: Pretty formatting:
      const config = { retries: 3, timeout: 5000 };
      const prettyJson = JSON.stringify(config, null, 2);
      console.log(prettyJson);
      a. "Pretty" kya hai?
        => JSON normally ek hi packed line mein aata hai ({"retries":3,"timeout":5000}). Pretty ka matlab hai usko insaan ke padhne layak banana — har key ko nayi line mein aur thodi space/indent ke saath.

      b. Kaise karte hain?
        => JSON.stringify() ke 3rd slot mein space count de do:
        Ex: const config = { retries: 3, timeout: 5000 };

            // 1. Default (packed)
            JSON.stringify(config);  // '{"retries":3,"timeout":5000}'

            // 2. Pretty with 2 spaces
            JSON.stringify(config, null, 2);
                // {
                //   "timeout": 5000
                //   "retries": 3,
                // }

            // 3. Pretty with 4 spaces
            JSON.stringify(config, null, 4);
                // {
                //     "retries": 3,
                //     "timeout": 5000
                // }
        NOTE: here 'null' is a filler ── JSON.stringify(value, replacer, space)

Topic 21: JSON Serialization Limitations & Circular References
  ---------- iss chutiyaap ko mai yhi leave kr rha hu ----------



Phase 3 — Methods & "this" Keyword
Topic 22. Object Methods & Method Invocation:
  A. Concept Breakdown: 
    => Method: Object ke andar stored function (shorthand greet() {} ya greet: function() {}).
    => Dot invocation (obj.method()): Normal call; caller object automatically context mein aata hai.
    => Bracket invocation (obj["method"]()): Dynamic method name se call karne ke liye.
    => Detached call trap: Agar method ko variable mein nikaal liya (const fn = obj.method; fn();), toh woh ab simple function call ban gaya — object se link toot jaata hai.
    
  Ex: const student = {
        name: "Kartik",
        sayHi() {
          console.log("Hi from", "this".name);
        }
      };

      student.sayHi(); // "Hi from Kartik"
  
  Ex: const actions = {
        start() {
          return "started";
        },
        stop() {
          return "stopped";
        }
      };

      const cmd = "start";
      console.log(actions[cmd]()); // "started"

  Ex: const formatter = {
        upper(text) {
          return text.toUpperCase();
        },
        lower(text) {
          return text.toLowerCase();
        },
        trim(text) {
          return text.trim();
        }
      };

      function applyFormat(mode, input) {
        const method = formatter[mode]; // dynamic lookup
        if (typeof method !== "function") {
          return input;
        }
        return method(input); // method invocation
      }

      console.log(applyFormat("upper", "kartik")); // "KARTIK"
      console.log(applyFormat("trim", "  hi  ")); // "hi"
      console.log(applyFormat("slug", "hi"));     // "hi" (safe fallback)

Topic 23: Global "this" vs Function "this":
  A. Concept Breakdown: "this" koi fixed variable nahi hai jo code likhte waqt lock ho jaaye. Yeh ek runtime pointer hai — yani kaun ya kaise call hua, us hisaab se badalta hai.

  Part 1: Global "this" (Top-level mein "this" kya hota hai?): 
    => Jab kisi function ya object ke bahar (top level pe) console.log(this) likhte hai, toh usko Global "this" kehte hain.
        ENVIRONMENT   Global "this" kya hota hai?
          Browser          window object
          Node.js          {}
  
  Part 2: Function this (Normal function ke andar this kya hota hai?)
    => Normal function ke andar this ka behavior strict mode aur call karne ke tareeqe pe depend karta hai.
      a. Strict mode mein standalone call (fn()):
        => this = undefined
      b. Non-strict mode mein standalone call (fn()):
        => this = global object
      c. Method call (obj.fn()):
        => this = obj (dot ke left wala object).
  
  Ex: "use strict";

      function check() {
        console.log(this);
      }
      
      check(); // undefined
      
  Ex: function sloppy() {
        return this;
      }

      function strictFn() {
        "use strict";
        return this;
      }

      console.log(strictFn()); // undefined
      console.log(sloppy());   // global object
    
  Ex: "use strict";

      function describe() {
        return this?.label ?? "no-owner";
      }

      const obj = {
        label: "main-box",
        describe
      };

      console.log(describe());     // "no-owner" (standalone call -> this is undefined)
      console.log(obj.describe()); // "main-box" (method call -> this is obj)
  
  Ex: "use strict";

      function requireOwner() {
        if (this == null) {
          throw new Error("Function must be called with an owner context");
        }
        return this.id;
      }

      const service = { id: "auth-service", requireOwner };

      console.log(service.requireOwner()); // "auth-service"
      console.log(requireOwner()) // throws Error: Function must be called with an owner context

      DETAILED CHRONOLOGY:
      Step 0 — Setup:
        => "use strict"; pure file/scope ko strict mode mein lock kar deta hai
        => requireOwner function memory mein register hota hai. Abhi iska this fix nahi hai
        => service object banta hai with id: "auth-service" aur requireOwner property (jo usi function ka reference rakhti hai).
      
      Run 1 — Success path: service.requireOwner()
        => Call site check: Dot ke left side mein service hai → yeh method invocation hai.
        => this binding: JS this ko service pe set karta hai.
        => Guard check (if (this == null)): this service hai (na null, na undefined), isliye if block skip.
        => Property lookup: this.id → service.id → "auth-service".
        => Output: console.log print karta hai "auth-service".

      Run 2 — Guard/crash path: requireOwner()
        => Call site check: Dot ke left side mein kuch nahi hai → yeh standalone call hai.
        => this binding: Strict mode ki wajah se this = undefined.
        => Guard check (if (this == null)): Loose equality == mein null aur undefined barabar maane jaate hain (undefined == null → true).
        => Error throw: if ke andar jaakar throw new Error("Function must be called with an owner context") chal jaata hai — return this.id tak line pahunchti hi nahi.

  Ex: const counter = {
        value: 10,
        show() {
          return this.value;
        }
      };

      const detachedShow = counter.show;
      console.log(detachedShow()); // non-strict: undefined | strict mode: TypeError

  Ex: const counter = {
        value: 10,
        show() {
          return this.value;
        }
      };

      const detachedShow = counter.show();
      console.log(detachedShow);   // 10
      console.log(detachedShow()); // TypeError: detachedShow is not a function

Topic 24: Implicit Binding (obj.method())
  A. Concept Breakdown:
    => Rule of thumb: Dot ke immediately left mein jo object hai, wahi this banega.
    => Works with bracket notation too: obj["method"]() mein bhi this = obj.
    => Nested objects (a.b.fn()): Sirf last dot ke left wala object (b) this hota hai, a nahi.
    => Fragile binding: Agar method ko kisi aur jagah pass ya detach kar diya, toh implicit binding toot jaati hai.
    NOTE: 
      user.greet()          ──▶ this = user
      app.auth.login()      ──▶ this = app.auth  (NOT app)
      const fn = user.greet
      fn()                  ──▶ implicit binding lost

  Ex: const user = {
        name: "Kartik",
        greet() {
          return `Hi, ${this.name}`;
        }
      };

      console.log(user.greet()); // "Hi, Kartik"
  
  Ex: const academy = {
        name: "MDU",
        dept: {
          name: "CSE",
          info() {
            return `${this.name}`;
          }
        }
      };

      console.log(academy.dept.info()); // "CSE" (dot ke turant left mein `dept` hai)
  
  Ex: function getSummary() {
        return `${this.title} (${this.year})`;
      }

      const movieA = { title: "Inception", year: 2010, getSummary };
      const movieB = { title: "Interstellar", year: 2014, getSummary };

      console.log(movieA.getSummary()); // "Inception (2010)"
      console.log(movieB.getSummary()); // "Interstellar (2014)"
  
  Ex: const store = {
        currency: "INR",
        format(amount) {
          return `${this.currency} ${amount}`;
        }
      };

      const alias = store;
      const key = "format";

      console.log(alias[key](499)); // "INR 499" (alias aur store same reference hain)

Topic 25: Detached Methods & Lost this  
  => Humne dekha ki Implicit Binding (obj.method()) tab kaam karti hai jab call expression mein dot ke left pe owner object ho. Detached Methods uska exact flip side hai: jab tum method ka reference nikaal kar kisi aur jagah store ya pass kar dete ho, toh obj.method() wali shakal khatam ho jaati hai — aur this lose ho jaata hai.

  A. Concept Breakdown: 
    => Detach hone ka matlab: Function ka reference copy ho gaya, lekin dot ke left wala owner (obj) saath nahi gaya.
    => Kya hota hai call time pe:
      => obj.method() → dot ke left mein obj hai → this = obj.
      => const fn = obj.method; fn(); → dot ke left mein kuch nahi → this lose ho jaata hai.

  Ex: const student = {
        name: "Kartik",
        getName() {
          return this.name;
        }
      };


      const detachedGetName = student.getName;
      console.log(student.getName()); // "Kartik"
      console.log(detachedGetName()); // undefined

  Ex: const wallet = {
        balance: 500,
        showBalance() {
          return this.balance;
        }
      };

      function runFn(fn) {
        return fn(); 
      }

      console.log(wallet.showBalance());       // 500
      console.log(runFn(wallet.showBalance))   // undefined
    CHRONOLOGY:
      a. console.log(wallet.showBalance())
        => Pehle andar ka expression evaluate hota hai: wallet.showBalance()
        => Dot ke left mein wallet hai → implicit binding se this = wallet
        => this.balance → wallet.balance → 500 return hota hai
        => console.log(500) → screen pe 500 print hota hai
      
      b. console.log(runFn(wallet.showBalance))
        => wallet.showBalance ko call nahi kiya jaata — sirf us function ka reference nikaala jaata hai (wallet ka link saath nahi jaata).
        => runFn call hota hai: Woh reference runFn ke local parameter fn mein copy ho jaata hai.
        => runFn ke andar return fn() chalta hai: fn ke aage koi wallet. nahi hai — yeh detached / standalone call hai.
        => this lose ho jaata hai: and undefined aajata hai 
                               

  Ex: const profileA = {
        city: "Rohtak",
        getCity() {
          return this.city;
        }
      };
      
      const profileB = {
        city: "Delhi"
      };
      
      profileB.getCity = profileA.getCity;
      const copy = profileB.getCity;
      
      console.log(profileB.getCity()); // Delhi
      console.log(copy())              // Undefined
    CHRONOLOGY: 
      a. const copy = profileB.getCity;
        => profileB.getCity se function ka reference nikaal kar copy mein daal diya gaya.
        => profileB ka link saath nahi gaya; copy ab ek plain variable hai.
      
      b. console.log(profileB.getCity());
        => Pehle andar ka profileB.getCity() evaluate hota hai.
        => Dot ke immediately left mein profileB hai → implicit binding se this = profileB.
        => this.city → profileB.city → "Delhi" return hota hai.
        => console.log screen pe "Delhi" print karta hai.
      
      c. console.log(copy());
        => copy() ek detached / standalone call hai (dot ke left mein koi object nahi).
        => this lose ho jaata hai: undefined 
    
  
  Ex: function callOnOwner(owner, methodName, value) {
        const fn = owner?.[methodName];
        if (typeof fn !== "function") {
          return undefined;
        }
        return owner[methodName](value); // dot ke saath call -> implicit binding preserved
      }

      const multiplier = {
        factor: 4,
        apply(x) {
          return x * this.factor;
        }
      };

      console.log(callOnOwner(multiplier, "apply", 5)); // 20
    CHRONOLOGY:
      a. multiplier bana: factor: 4 aur apply method ready.
      b. callOnOwner(multiplier, "apply", 5) chala: Arguments receive hue: owner = multiplier, methodName = "apply", value = 5.
      c. Safe lookup (const fn = owner?.[methodName]): ?. pehle check karta hai ki owner null/undefined toh nahi; phir multiplier["apply"] nikaal kar fn mein rakhta hai.
      d. Guard check (typeof fn !== "function"): Agar missing key ya non-function value hoti toh crash ke bajay undefined return hota; yahan fn function hai, toh aage badha.
      e. Preserved invocation (return owner[methodName](value)): Yahan fn(value) nahi likha — owner[methodName](value) likha hai. Bracket notation ke saath owner abhi bhi call site pe मौजूद hai, isliye this = multiplier.
      f. Calculation & return: 5 * 4 = 20 → console.log prints 20.

Topic 26: Normal Function vs Arrow Function this
  => Topic 23–25 mein humne dekha ki normal function ka this call time pe decide hota hai (obj.fn() → this = obj, detached fn() → this lost).
  => Arrow Function (() => {}) is rule ko completely todti hai — uska apna this hota hi nahi.
  A. Concept Breakdown: 
    => Normal function (function() {}):
      - Dynamic this (call-site se decide hota hai).
      - obj.fn() → this = obj.
      - Detached fn() → strict mein undefined, non-strict mein global object.
    => Arrow function (() => {}):
      - Lexical this (code likhne ki jagah ke surrounding scope se this capture karta hai).
      - Dot (obj.arrowFn()) lagane se bhi arrow function ka this change nahi hota.
      - Detached copy (const f = obj.arrowFn; f()) karne par bhi wahi outer this rehta hai lose nahi hota, lekin aksar galat object point karta hai.
    
  Ex: const normalObj = {
        name: "Kartik",
        greet() {
          return this.name;
        }
      };

      const arrowObj = {
        name: "Kartik",
        greet: () => {
          return this?.name;
        }
      };

      console.log(normalObj.greet()); // "Kartik"
      console.log(arrowObj.greet());  // undefined: outer se this liya
    
  Ex: const box = {
        label: "A",
        normal() {
          return this.label;
        },
        arrow: () => {
          return this;
        }
      };

      const detachedNormal = box.normal;
      const detachedArrow = box.arrow;

      console.log(box.normal());      // "A"
      console.log(detachedArrow());   // {}
      console.log(detachedNormal())   // undefined

  Ex: const team = {
        lead: "Kartik",
        members: ["Aman", "Riya"],
        formatMembers() {
          return this.members.map((member) => `${this.lead} -> ${member}`);
        }
      };

      console.log(team.formatMembers()); // ["Kartik -> Aman", "Kartik -> Riya"]

Topic 27: Nested Functions & Lexical this:
  => Topic 26 mein tumne dekha ki normal function ka this call time pe set hota hai, jabki arrow function ka this banate waqt surrounding scope se lock ho jaata hai.
  => Ab Topic 29 mein dekhte hain ki jab ek function ke andar doosra function (nested function) likha ho, toh this kaise behave karta hai.

  A. Concept Breakdown: 
    a. Nested Normal Function ('function inner() inside obj.outer()'):
      => Bahar wale obj.outer() mein this = obj hota hai.
      => Lekin andar wale inner() ko jab standalone inner() call karoge, toh woh outer ka this inherit nahi karega. Strict mode mein this = undefined, non-strict mein global object (Window / global).

    b. Nested Arrow Function (() => {} inside obj.outer()):
      => Apna this nahi hota; apne enclosing (bahar wale) scope ka this pakad leta hai. 
      => Agar outer outer() method call (obj.outer()) se chala, toh arrow ke andar this = obj milega.

    c. Nested Normal Function inside a Standalone Function:
      => Dono standalone calls mein this strict mode mein undefined aur non-strict mein global object.

  Ex: "use strict";

      const user = {
        name: "Kartik",
        show() {
          function inner() {
            return this;
          }
          return inner();
        }
      };

      console.log(user.show()); // undefined
      CHRONOLOGY:
      a. Run 1 — Outer call: user.show()
        - Call site check: Dot ke left side mein user hai → yeh implicit/method binding hai.
        - this binding: show ke andar this = user.
        - Function declaration: show ke andar inner function register hota hai (abhi call nahi hua).
      
      b. Run 2 — Inner call: return inner()
        - Call site check: inner() ke aage koi dot ya owner nahi hai → yeh standalone call hai.
        - this binding: Strict mode ki wajah se this = undefined (yahan show ka this = user inherit nahi hota).
        - Return value: inner() undefined return karta hai, aur show() wahi undefined aage return kar deta hai.

  Ex: const user = {
        name: "Kartik",
        show() {
          const inner = () => {
            return this.name;
          };
          return inner();
        }
      };

      console.log(user.show()); // "Kartik"
      CHRONOLOGY:
      a. Run 1 — Outer call: user.show()
        - Call site check: Dot ke left side mein user hai → yeh implicit/method binding hai.
        - this binding: show ke andar this = user.
        - Arrow function creation: const inner = () => { return this.name; }; banate waqt apna this nahi banata; apne surrounding scope (show) ka lexical this (user) pakad leta hai.

      b. Run 2 — Inner call: return inner()
        - Call site check: inner() standalone call hai (koi dot nahi), lekin arrow function call-site this ko ignore karta hai.
        - this binding: Captured lexical this = user hi rehta hai.
        - Property lookup: this.name → user.name → "Kartik" return hota hai, aur show() wahi "Kartik" aage return kar deta hai.

  Ex: const card = {
        title: "JS Notes",
        check() {
          function normalInner() {
            return this?.title;
          }
          const arrowInner = () => {
            return this.title;
          };

          console.log(normalInner()); // undefined
          console.log(arrowInner());  // "JS Notes"
        }
      };
      card.check();
      CHRONOLOGY:
      a. Run 1 — Outer call: card.check() 
        - Call site check: Dot ke left side mein card hai → yeh implicit/method binding hai.
        - this binding: check ke andar this = card.
        - Inner functions setup:  
          - normalInner declaration register hota hai (iska this call time pe decide hoga).
          - arrowInner arrow function create hota hai aur banate waqt check ka lexical this (card) capture kar leta hai.

      b. Run 2 — First log: console.log(normalInner())
        - Call site check: normalInner() standalone call hai (koi dot nahi).
        - this binding: Strict mode ki wajah se this = undefined (check ka this inherit nahi hua).
        - Property lookup: this?.title → undefined?.title → undefined.
      
      c. Run 3 — Second log: console.log(arrowInner())
        - Call site check: arrowInner() standalone call hai (koi dot nahi), lekin arrow function call-site this ko ignore karta hai
        - this binding: Captured lexical this = card hi rehta hai.
        - Property lookup: this.title → card.title → "JS Notes".

  Ex: const cart = {
        currency: "INR",
        items: [199, 299],
        buildSummary() {
          const formatLine = (price) => `${this.currency} ${price}`;

          function computeTotal(list) {
            let sum = 0;
            for (const n of list) {
              sum += n;
            }
            return sum;
          }

          return {
            lines: this.items.map(formatLine),
            total: computeTotal(this.items)
          };
        }
      };

      console.log(cart.buildSummary());
      // { lines: [ 'INR 199', 'INR 299' ], total: 498 }
      CHRONOLOGY:
      a. Run 1 — Outer call: cart.buildSummary()
        - Call site check: Dot ke left side mein cart hai → implicit/method binding.
        - this binding: buildSummary ke andar this = cart.
        - formatLine creation: Arrow function banate waqt apna this nahi banata; buildSummary ka lexical this (cart) lock kar leta hai.
        - computeTotal declaration: Normal function register hota hai (this ki zaroorat hi nahi, sirf list parameter pe kaam karta hai).

      b. Run 2 — Return object evaluate hona shuru (return { ... })   
        => Property 1 — lines: this.items.map(formatLine):
          - this.items → cart.items ([199, 299]).
          - .map(formatLine) har element ke liye formatLine ko standalone call karta hai, lekin arrow function hone ki wajah se uska this hamesha cart hi rehta hai.
          - Iteration 1 (199): ${this.currency} 199 → "INR 199".
          - Iteration 2 (299): ${this.currency} 299 → "INR 299".
          - lines = ["INR 199", "INR 299"].
        => Property 2 — total: computeTotal(this.items):
          - this.items → [199, 299] argument ke roop mein pass hota hai.
          - computeTotal standalone call hota hai (sum = 0 → 0 + 199 = 199 → 199 + 299 = 498) → 498 return.
    
      c. Run 3 — Final return & console.log
        - buildSummary() return karta hai: { lines: ["INR 199", "INR 299"], total: 498 }.

Topic 28: Explicit Binding (call(), apply(), bind())
  => 25–27 mein humne dekha ki jab method detach ho jaata hai ya nested normal function chalta hai, toh this lose ho jaata hai (undefined in strict mode / global object in non-strict).
  => Explicit Binding ka matlab hai: tum khud force karke batate ho ki is function ke andar this kaun hoga.
  
  A. Concept Breakdown: Teeno methods kisi normal function ke prototype pe hote hain:
    => fn.call(thisArg, arg1, arg2, ...): Function ko turant chalata hai, this = thisArg, arguments comma-separated jaate hain.
    => fn.apply(thisArg, [arg1, arg2, ...]): Function ko turant chalata hai, this = thisArg, arguments ek array mein jaate hain.
    => fn.bind(thisArg, arg1, arg2, ...): Function ko turant nahi chalata — ek naya bound function return karta hai jiska this permanent thisArg pe lock ho jaata hai.
    NOTES:
      detachedFn.call(owner, x, y)      ──▶ runs NOW,   this = owner
      detachedFn.apply(owner, [x, y])   ──▶ runs NOW,   this = owner
      const bound = detachedFn.bind(owner, x)
      bound(y)                          ──▶ runs LATER, this = owner

  Ex: const user = {
        name: "Kartik",
        greet(greeting) {
          return `${greeting}, ${this.name}`;
        }
      };

      const detachedGreet = user.greet;

      console.log(detachedGreet.call(user, "Hi"));      // "Hi, Kartik"
      console.log(detachedGreet.apply(user, ["Hey"]));  // "Hey, Kartik"

      const boundGreet = detachedGreet.bind(user);
      console.log(boundGreet("Hello"));                 // "Hello, Kartik"
      CHRONOLOGY:
      a. Run 1 — detachedGreet.call(user, "Hi")
        - .call(...) invoke hua on detachedGreet.  
        - 1st arg (user): Function ke andar this ko forcibly user set kiya. 
        - 2nd arg ("Hi"): Normal comma-separated argument ke roop mein greeting mein gaya. 
        - Immediate execution: greet turant chala → `${"Hi"}, ${user.name}` → "Hi, Kartik". 
        
      b. Run 2 — detachedGreet.apply(user, ["Hey"])
        - .apply(...) invoke hua on detachedGreet.  
        - 1st arg (user): this = user.
        - 2nd arg (["Hey"]): Array unpack ho kar greeting = "Hey" bana.  
        - Immediate execution: greet turant chala → "Hey, Kartik".

      c. Run 3 — const boundGreet = detachedGreet.bind(user);
        - .bind(user) invoke hua on detachedGreet.
        - No immediate execution: greet abhi nahi chala.
        - New bound function created: Ek naya function bana jiska this permanent user pe lock ho gaya, aur woh boundGreet mein store hua.

      d. Run 4 — console.log(boundGreet("Hello"));
        - boundGreet("Hello") standalone call hua (koi dot nahi, koi .call nahi).
        - Kyunki yeh bound function hai, iska locked this (user) apne aap apply ho gaya.
        - "Hello" argument greeting mein gaya → "Hello, Kartik" return hua.
        - console.log prints "Hello, Kartik".

  Ex: function bill(tax, tip) {
        return `${this.shop}: ${this.amount + tax + tip}`;
      }

      const cafe = { shop: "BrewHub", amount: 200 };
      const dhaba = { shop: "Highway", amount: 150 };

      console.log(bill.call(cafe, 20, 10));      // "BrewHub: 230"
      console.log(bill.apply(dhaba, [15, 25]));  // "Highway: 190"

  Ex: const multiplier = {
        factor: 5,
        scale(base, bonus) {
          return base * this.factor + bonus;
        }
      };

      const gandu = multiplier.scale.bind(multiplier, 10);
      const copy = gandu;

      console.log(copy(3)); // 53
      
  Ex: function whoAmI() {
        return this.label;
      }

      const first = { label: "FIRST" };
      const second = { label: "SECOND" };

      const locked = whoAmI.bind(first);
      const secondOwner = { label: "THIRD", whoAmI: locked };

      console.log(locked.call(second));    // "FIRST"
      console.log(secondOwner.whoAmI());   // "FIRST"
      CHRONOLOGY:
      a. Run 1 — Hard lock with bind: const locked = whoAmI.bind(first);
        - 'whoAmI.bind(first)' ek naya bound function banata hai aur uska 'this' permanently 'first' pe lock kar deta hai. 
        - 'whoAmI' khud change nahi hota; 'locked' mein yeh locked wrapper store hota hai.
         
      b. Run 2 — Object creation with borrowing: 'const secondOwner = { label: "THIRD", whoAmI: locked };'
        - Ek naya object banta hai jisme 'label: "THIRD"' hai aur 'whoAmI' property mein 'locked' ka reference attach hota hai.

      c. Run 3 — Explicit override attempt: 'console.log(locked.call(second));'
        - Tumne '.call(second)' ke through 'second' pass karke 'this' ko override karne ki koshish ki.
        - 'bind()' ka rule jeet jaata hai: hard-bound 'this' ko 'call()' ya 'apply()' nahi tod sakte.
        - 'whoAmI' ke andar 'this' abhi bhi 'first' hai → 'first.label' → "FIRST".

      d. Run 4 — Implicit binding attempt: 'console.log(secondOwner.whoAmI());'
        - Dot ke left side mein 'secondOwner' hai (implicit binding), lekin 'whoAmI' property pe 'locked' (bound function) rakha hai.
        - 'bind()' ka rule yahan bhi jeet jaata hai: implicit/dot binding bhi bound 'this' ko override nahi kar sakti.
        - 'this' abhi bhi first hai → "FIRST".
        - console.log prints "FIRST".     
      
~~~~~~~~~~~~~~~~~~~~~~~~~~~~ THE END ~~~~~~~~~~~~~~~~~~~~~~~~~~~~

---

## ⚡ Final Quick Revision Cheat Sheet (Topics 1–30)

### Phase 1: Object Fundamentals (1–13)
1. Creation & Methods: `{ key: value }`; methods are functions stored as property values.
2. Dot vs Bracket: `obj.key` for static valid identifiers; `obj[key]` for spaces, hyphens, numbers, or dynamic variables.
3. Add / Update / Delete: `obj.a = 1` adds/updates; `delete obj.a` removes the key (avoid abusing in hot loops).
4. Computed Keys: `{ [varName]: value }` evaluates the key expression at object creation time.
5. `in` vs `Object.hasOwn()`: `in` checks own + prototype chain; `Object.hasOwn(obj, "k")` checks own properties only (safer).
6. Reference & Mutation: Objects are copied/passed by reference; modifying via one variable mutates the same memory object.
7. Equality & `const`: `{}` `===` `{}` is `false` (compares memory address, not content). `const` blocks reassignment, NOT mutation.
8. `keys / values / entries`: All three return arrays of own enumerable properties (`entries` gives `[key, value]` pairs).
9. `Object.fromEntries()`: Reverse of `Object.entries()` — converts `[key, value]` pairs (or a `Map`) back into a plain object.
10. `for...in`: Loops over own + inherited enumerable keys — always guard with `Object.hasOwn()` if you only want own keys.
11. Destructuring: `const { a, b: alias } = obj;` extracts values; missing keys give `undefined`.
12. Nested & Defaults: `const { user: { name = "Guest" } = {} } = data;` — defaults only trigger on `undefined`, NOT `null`.
13. Spread & Rest: `{ ...obj }` does a shallow copy (later keys overwrite earlier ones); `{ a, ...rest }` collects remaining own enumerable keys.

---

### Phase 2: Advanced Object Manipulation (14–23)
14. Shallow vs Deep Copy: Shallow copies only top level (nested objects still share references); deep copy clones every level independently.
15. `Object.assign(target, src)`:*Mutates `target` and does a shallow copy (use `{}` as target to avoid mutation).
16. `structuredClone()`: Native deep copy (handles circular refs, `Date`, `Map`, `Set`); fails on functions, DOM nodes, and symbols.
17. Immutable Updates: Return a new object instead of mutating: `{ ...state, nested: { ...state.nested, x: 2 } }`.
18. `freeze()` vs `seal()`: `seal()` blocks add/delete (existing values stay editable). `freeze()` blocks add/delete + updates (both are shallow!).
19. Optional Chaining (`?.`): `obj?.a?.b`, `obj?.[k]`, `obj?.fn?.()` — short-circuits to `undefined` if left side is `null` or `undefined`.
20. Nullish Coalescing (`??`): Falls back only on `null` or `undefined` (keeps `0`, `""`, and `false` intact — unlike `||`).
21. Nullish Assignment (`??=`): `obj.x ??= 10` assigns `10` only if `obj.x` is `null` or `undefined`.
22. `JSON.stringify / parse`: Converts object ↔ JSON string; quick deep-copy trick only for pure JSON-safe data.
23. JSON Limitations: Silently drops `undefined`, functions, symbols; turns `Date` into ISO string, `NaN`/`Infinity` into `null`; throws on circular references.

---

### Phase 3: Methods & `this` Keyword (24–30)
24. Method Invocation: `this` depends on how a function is called (call-site), NOT where it is written (except arrow functions).
25. Global vs Function `this`: Global is `window` (browser) / `globalThis`. Regular standalone function call: `window`/`globalThis` (sloppy mode), `undefined` (strict mode).
26. Implicit Binding: In `obj.method()`, `this` is the object left of the dot (`obj`).
27. Detached Methods: `const fn = obj.method; fn();` loses `this` (becomes `undefined` in strict mode or global object).
28. Normal vs Arrow `this`: Normal functions get `this` dynamically from the call-site. Arrow functions have no own `this` — they inherit it lexically from the outer scope.
29. Nested Functions: A normal function inside a method loses `obj` as `this`; an arrow function inside a method keeps `obj` via lexical `this`.
30. `call`, `apply`, `bind`: All explicitly set `this`.
  * `fn.call(ctx, a, b)` → runs now, args comma-separated.
  * `fn.apply(ctx, [a, b])` → runs now, args in an array.
  * `fn.bind(ctx, a)` → returns a new bound function (runs later; `this` is locked).

---

### Top 5 Exam/Interview Traps to Remember
1. `const obj = { a: 1 }` prevents `obj = {}`, NOT `obj.a = 2`.
2. `Object.freeze()` is shallow — nested objects can still be mutated.
3. Arrow functions ignore `call()`, `apply()`, and `bind()` for changing `this`.
4. `obj.count ?? 10` returns `0` if `obj.count` is `0`; `||` wrongly returns `10`.
5. `structuredClone()` throws a `DataCloneError` if the object contains a function.
