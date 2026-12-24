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
        city: "Rohtak"
      };

      for (const key in user) {
        console.log(key, "=>", user[key]);
      }
      // name => Kartik
      // age => 20
      // city => Rohtak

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
          city: "Rohtak",
          pin: 124001
        }
      };

      const {name: studentName, address: { city: homeCity, pin: fex } } = student;

      console.log(studentName); // "Kartik"
      console.log(homeCity);    // "Rohtak"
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

      console.log(getCity({ address: { city: "Rohtak" } })); // "Rohtak"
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


      





        
        

    



            




        

        


            