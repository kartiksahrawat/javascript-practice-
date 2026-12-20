Step 0: Array Kya Hai Aur Kyun Chahiye?
    => Array ek ordered, zero-indexed collection hai jisme multiple values ek hi variable ke andar sequential order mein store hoti hain.

    a. Single Variables Kyun Kaam Nahi Aate?
        Maan le tumhare paas 4 scores hain (n1, n2, n3, n4). Agar aise hi 50 scores aa jaayein toh 50 variables create krna possible and optimized way nhii hai 

    b. Array Kya Solve Karta Hai?
        Ek hi nums identifier ke andar values ko index (0, 1, 2, ...) ke through organize kar deta hai.

    c. Zero-Based Indexing: indexing zero se hi kyu start hoti hai because vo distance batata hai from start.
        Ex: let arr = [10,20,30]
            => Index 0: Starting point se 0 step aage -> pehla element (10).
            => Index 1: Starting point se 1 step aage -> doosra element (20).
            => Index 2: Starting point se 2 steps aage -> teesra element (30).

    d. ".length" Property: .length array ki ek built-in property hai jo array ke total elements ki count batati hai—jo hamesha last valid index + 1 hoti hai.
        Ex: let nums = [10, 20, 30];
            let len = nums.length;

Step 1: Array Creation, Reading & Updating Elements
    A. Array Creation {[], Array.of(), new Array()}: 
        a. let arr = [10, 20, 30]
            => nums = [10, 20, 30] ek array banata hai jisme 3 elements (10, 20, 30) hain aur length 3 hai.

        b. let arr2 = Array.of(10, 20, 30)
            => Array.of(5, 15) diye gaye arguments se direct array [5, 15] banata hai—chahe 1 argument ho ya zyada.

        c. let arr3 = new Array(3)
            => new Array(3) ek single number dene par 3 empty slots (length: 3) wala array banata hai, values 5 ya 3 nahi daalta. Isliye literal [] ya Array.of() zyada predictable rehta hai.
    
    B. Reading Elements & Out-of-Bounds Access: Index notation arr[index] se element read hota hai.
        Ex: let nums = [10, 20, 30];
            console.log(nums[0])  // first element read krega means 10
            console.log(nums[nums.length - 1]) // (nums[2]) aakhri element 30 read karta hai.
            console.log(nums[5]) // nums[5] array ki range ke bahar hai that is why undefined return krega

    C. Updating Elements & Sparse Slots: Existing index par assign karne se value overwrite hoti hai. Agar beech ka index skip karke kaafi aage assign karoge, toh beech mein sparse empty slots ban jaate hain.
        Ex: let nums = [10, 20, 30];
            nums[1] = 25;
            nums[5] = 60;
            console.log(nums) // [10, 25, 30, undefined, undefined, 60]

Step 2: Loops & Manual Array Traversal (for Loop First): Jab array ke har element par kaam karna ho, tab manual "for" loop sabse direct aur transparent tareeka hai. Isse indexing aur boundary conditions par poora control rehta hai.
    A. Forward Traversal: 
        Ex: let nums = [10, 25, 40, 55];
            let total = 0;
            for (let i = 0; i < nums.length; i++) {
              total += nums[i];
            }
            console.log(total); // 130
    
    B. Reverse Traversal: 
        Exa:(array ko ulta krna)
            let nums = [10, 25, 40, 55];
            let rev = []
            let idx = 0
            for (let i = nums.length-1; i>=0; i--){
              rev[idx] = nums[i]
              idx++
            }
            console.log(rev) // [ 55, 40, 25, 10 ]

        Exb:(array ko custom gap se chalana)
            let nums = [10, 25, 40, 55];
            let alt = []
            let idx = 0
            for (let i=0; i<nums.length; i+=2){
              alt[idx] = nums[i]
              idx++
            }
            console.log(alt) // [10, 40]

    C. Loop Control (break aur continue) + Manual Logic:
        => continue: Current iteration ke baaki statements skip karke seedha next iteration (i++) par bhejta hai.
        => break: Poora loop turant terminate kar deta hai.
        Ex:
            let nums = [12, 5, 28, 19, 40];
                let evenSum = 0
                let foundBig = false
            for (let i = 0; i < nums.length; i++) {
                if (nums[i] % 2 !== 0) {
                    continue;
                }
                evenSum += nums[i];

                if (nums[i] > 25) {
                    foundBig = true;
                    break;
                }
            }  // 40
               // True
    
    D. for...of Loop: Jab array ki values chahiye aur index (i) ka koi kaam nahi hai, toh for...of sabse clean aur readable loop hai.
        => Kya karta hai: Array ke har element ko left-to-right ek-ek karke variable mein nikaalta hai.
        => Limitation: Direct index nahi deta (agar index chahiye toh normal for ya .entries() use hota hai).
        Ex: let skills = ["html", "css", "js"];
            let count = 0;
            
            for (let s of skills) {
              console.log(s);
              count++;
            }
            
            console.log(count); // html
                                // css
                                // js
                                // 3 
    
    E. entries(): Array ke har element ka index + value pair ek [index, value] array ke form mein nikaalta hai. Jab loop mein value ke saath-saath position bhi chahiye ho, tab kaam aata hai.
        Ex: let langs = ["html", "css", "js"];
            for (let [idx, item] of langs.entries()) {
              console.log(idx, item);
            }
            // 0 html
            // 1 css
            // 2 js


Step 3: Pass-by-Reference — Mutation vs. Rebinding
Arrays non-primitive hain. Jab kisi array ko doosre variable mein daalte hai ya function mein pass karte hai, toh poora array copy nahi hota— us reference (address) ki copy jaati hai.
    1. Mutation (Wahi Array Change Karna)
        Ex: let a = [1, 2, 3];
            let b = a;
            b[0] = 99;
            console.log(a); // [99, 2, 3]
            console.log(b); // [99, 2, 3]

    2. Rebinding (Variable Ko Naye Reference Par Point Karana)
        Ex: let a = [1, 2, 3];
            let b = a;
            b = [4, 5, 6];
            console.log(a);
            console.log(b);

    3. Function Ke Andar Rule (Pure vs. Impure)
        Ex: function replaceLocal(arr) {
              arr = [0, 0];
              return arr;
            }
            let nums = [10, 20];
            let out = replaceLocal(nums);
            console.log(nums); // [10,20]
            console.log(out);  // [0,0]

Step 4: Core Mutating Methods (End & Start)
Ye charo methods original array me changes karte hai{modify the original array}
    A. push(val): Array ke end mein ek ya zyada values add karta hai and naya length return karta hai.
    B. pop(): Array ka last element remove karta hai; removed element return karta hai (empty array par undefined).
        Ex: let nums = [10, 20];
            let lenAfterPush = nums.push(30, 40);
            let popped = nums.pop();
            console.log(nums);         // [10, 20, 30, 40]
            console.log(lenAfterPush); // 4
            console.log(popped);       // 40
    
    C. unshift(val): Array ke starting mein values add karta hai and naya length return karta hai.
    D. shift(): Array ka pehla element remove karta hai; removed element return karta hai (empty array par undefined).
        Ex: let nums = [10, 20];
            let lenAfterUnshift = nums.unshift(30, 40);
            let shifted = nums.shift();
            console.log(nums);            // [30, 40, 10, 20]
            console.log(lenAfterUnshift); // 4
            console.log(shifted);         // 30


Step 5: slice(), splice(), Search & Checks Methods
    A. slice(start, end): Non-mutating. start se end - 1 tak elements copy karke naya array return karta hai; original array safe rehta hai.
    B. splice(start, deleteCount, ...items): Mutating. start index se deleteCount elements hataata hai, unhi jagah items insert karta hai, aur removed elements ka array return karta hai.
        Ex: let nums = [10, 20, 30, 40, 50];
            let part = nums.slice(1, 4);
            console.log(part); // [20, 30, 40]
            console.log(nums); // [10, 20, 30, 40, 50]

            let removed = nums.splice(2, 1, 35, 36);
            console.log(removed);  // [30]
            console.log(nums);     // [10,20,35,36,40,50]
    
    C. indexOf(val): Pehla matching index return karta hai; na mile toh -1.
    D. lastIndexOf(val): Aakhri matching index return karta hai; na mile toh -1.
    E. includes(val): Boolean (true/false) return karta hai; NaN ko bhi sahi detect karta hai.
        Ex: let tags = ["js", "css", "js", "html"];
            let firstJs = tags.indexOf("js");
            let lastJs = tags.lastIndexOf("js");
            let hasSql = tags.includes("sql");
            console.log(firstJs); // 0
            console.log(lastJs);  // 2
            console.log(hasSql);  // false

    F. find(fn): Pehla element return karta hai jiske liye fn true ho (warna undefined).
    G. findIndex(fn): Uska index return karta hai (warna -1).
    H. some(fn): Kam se kam ek element true ho toh true.
    I. every(fn): Sabhi elements true hon toh true.
        Ex: let scores = [45, 72, 88, 60];
            let firstPass = scores.find((x) => x >= 70);
            let firstPassIdx = scores.findIndex((x) => x >= 70);
            let anyHigh = scores.some((x) => x >= 85);
            let allPass = scores.every((x) => x >= 50);
            console.log(firstPass);    // 72
            console.log(firstPassIdx); // 1
            console.log(anyHigh);      // true
            console.log(allPass);      // false
    
Step 6: Transformation & Reduction Methods (HOFs)
    A. forEach() vs map()
        => forEach(fn): Har element ke liye callback chalata hai; hamesha undefined return karta hai. Side effects ke liye use hota hai.
        => map(fn): Har element ko transform karke same length ka naya array return karta hai; original array safe rehta hai.
            Ex: let nums = [1, 2, 3];
                let eachOut = nums.forEach((x) => {
                  return x * 10;
                });

                let doubled = nums.map((x) => x * 2);
                console.log(eachOut); // undefined
                console.log(doubled); // [2, 4, 6]
                console.log(nums);    // [1, 2, 3]

    B. filter(fn): Jin elements ke liye callback true (truthy) return kare, sirf unhe rakh kar naya array banata hai. Length original se kam ya barabar ho sakti hai.
        Ex: let nums = [10, 15, 20, 25, 30];
            let above20 = nums.filter((x) => x > 20);
            console.log(above20); // [25, 30]
            console.log(nums);    // [10, 15, 20, 25, 30]

    C. reduce(fn, initVal): Array ko ek single value (sum, object, array) mein fold karta hai. Hamesha initial value pass karna safest hai taaki empty array par crash na ho.
        Ex: let nums = [10, 20, 30];
            let total = nums.reduce((acc, cur) => acc + cur, 0);
            console.log(total);

    D. Method Chaining
        Ex: let nums = [1, 2, 3, 4, 5, 6];
            let result = nums.filter((x) => x % 2 === 0).map((x) => x * 10).reduce((acc, cur) => acc + cur, 0);
            console.log(result); // 120
    
Step 7: Sorting, Copying & Immutability Patterns
    A. sort(): original array ko in-place modify karta hai aur by default elements ko strings mein convert karke unke UTF-16 character codes ke according ascending order mein sort karta hai.
        Ex: let nums = [10, 2, 100, 25];
            nums.sort();
            console.log(nums); // [10, 100, 2, 25]

        Ex: In ascending order
            let nums2 = [10, 2, 100, 25];
            nums2.sort((a, b) => a - b);
            console.log(nums2); // [2, 10, 25, 100]
    
    B. Shallow Copy V/S Deep Copy
        B.i. Shallow Copy: best way to create shallow copy is ...spread operator.
            Ex: let grid = [[1, 2], [3, 4]];
                let copy = [...grid];
                copy[0][0] = 99;
                copy[1] = [7, 8];
                console.log(grid); // [[99, 2], [3, 4]]
                console.log(copy); // [[99, 2], [7, 8]]
            // means ki shallow copy me only upper slot ki copy hoti hai nested part ka only reference share hota hai that is why hum jab upper part ki copy me changes krte hai toh vo original arr me refect ni hote but nested part me kiye changes original me reflect hote hai bnecause nested part ki copy nhi bani just reference share hua hai
        
        B.ii. Deep Copy: best way to create deep copy is "structuredClone(val)"
            Ex: let grid = [[1, 2], [3, 4]];
                let deep = structuredClone(grid);
                deep[0][0] = 99;
                console.log(grid); // [[1, 2], [3, 4]]
                console.log(deep); // [[99, 2], [3, 4]]

    C. Modern Immutable Methods: 
        i. toSorted(): sort() ka non-mutating (safe) version hai—ye original array ko change nahi karta, balki sorted copy return karta hai. Default mein strings/UTF-16 order mein sort karta hai; numbers ke liye (a, b) => a - b dena padta hai.
            Ex: let scores = [100, 20, 5, 45];
                let asc = scores.toSorted((a, b) => a - b); 
                console.log(asc);     // [5, 20, 45, 100]
                console.log(scores);  // [100, 20, 5, 45]
        
        ii. toReversed(): Array ko ulta karne ka non-mutating tareeka hai—original array ka order safe rakhta hai aur naya reversed array deta hai. Last element se first element tak naya array return karta hai.
            Ex: let logs = ["login", "edit", "save"];
                let revLogs = logs.toReversed();
                console.log(revLogs); // ["save", "edit", "login"]
                console.log(logs);    // ["login", "edit", "save"]
        
        iii. toSpliced(): splice() ka immutable version hai—original array ko mutate kiye bina delete/insert karke naya array return karta hai. toSpliced(start, deleteCount, ...items) se naya array milta hai; removed elements ka array nahi milta.
            Ex: let items = ["a", "b", "c", "d"];
                let next = items.toSpliced(1, 2, "x");          
                console.log(next);   // ["a", "x", "d"]
                console.log(items);  // ["a", "b", "c", "d"]
        
        iv. with(): Kisi ek index ki value badalne ka clean, non-mutating tareeka hai—arr[i] = val ki jagah jab original array ko mutate nahi karna ho. arr.with(index, newValue) naya array return karta hai jisme sirf index updated hota hai; negative index (-1) bhi support karta hai.
            Ex: let nums = [10, 20, 30];
                let updated = nums.with(1, 99);
                let lastUpdated = nums.with(-1, 500); 
                console.log(updated);
                console.log(lastUpdated);
                console.log(nums);

Step 8: Array Destructuring & Spread / Rest:
    A. Array Destructuring, Skipping & Defaults: Destructuring se tu index-by-index likhne ke bajay direct variables mein values nikaal sakta hai.
        Ex: let nums = [10, 20, 30];
            let [a, , c, d = 99] = nums;
            console.log(a); // 10
            console.log(c); // 30
            console.log(d); // 99

    B. Swapping the variables:
        a. Array Destructuring:
            Ex: let x = 5;
                let y = 12;
                [x, y] = [y, x];
                console.log(x); // 12
                console.log(y); // 5

        b. Temporary Variable
            Ex: let x = 5;
                let y = 12;
                let temp = x
                x = y
                y = temp 
                console.log(x); // 12
                console.log(y); // 5

        c. Arithmetic Trick
            Ex: let x = 5;
                let y = 12;
                x = x+y
                y = x-y
                x = x-y
                console.log(x); // 12
                console.log(y); // 5

    C. Spread V/S Rest 
        => Spread (expand/unpack): Existing array ke elements ko khol kar naye array ya function call mein daalta hai.
            Ex: let a = [1, 2];
                let b = [3, 4];
                let combined = [0, ...a, ...b, 5];

                function sumThree(x, y, z) {
                  return x + y + z;
                }

                let total = sumThree(...a, 10);
                console.log(combined); // [0, 1, 2, 3, 4, 5]
                console.log(total); // 13

        => Rest (collect/pack): Alag-alag elements ya bache hue items ko ek naye array mein ikattha karta hai.
            Ex: let scores = [90, 80, 70, 60];
                let [top, second, ...others] = scores;

                function avg(...nums) {
                  let sum = 0;
                  for (let i = 0; i < nums.length; i++) {
                    sum += nums[i];
                  }
                  return sum / nums.length;
                }

                let mean = avg(10, 20, 30)
                console.log(top); // 90
                console.log(others); // [70, 60]
                console.log(mean); // 20
            
Step 9: Nested / Multidimensional Arrays & Flattening
Jab ek array ke andar doosre arrays hote hain, toh usse nested ya multidimensional array kehte hain.
    A. Creating & Reading Nested Arrays (2D Matrix): 2D array mein row index pehle aata hai aur column index baad mein (matrix[row][col]).
        Ex: let grid = [
              [10, 20, 30],
              [40, 50, 60]
            ];
            let cell = grid[1][2];
            console.log(cell); // 60
        
    B. Nested Loops Se Traversal: Har cell visit karne ke liye outer loop rows chalata hai aur inner loop columns.
        Ex: let grid = [
              [1, 2],
              [3, 4],
              [5, 6]
            ];
            let sum = 0;

            for (let r = 0; r < grid.length; r++) {
              for (let c = 0; c < grid[r].length; c++) {
                sum += grid[r][c];
              }
            }

            console.log(sum); //~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ ye wala samajh nhii aaya hai ~~~~~~~~~~~~~~~~~~~~~~~
    
    C. Flattening (flat() aur flatMap()):
        i. flat(depth): Nested levels ko khol kar 1D array banata hai (non-mutating). Default depth 1 hoti hai; Infinity dene par saare levels flatten ho jaate hain.

        ii. flatMap(fn): Pehle map() chalta hai, phir 1 level ka flat() karta hai.
            Ex: let nested = [1, [2, [3, 4]], 5];
                let flat1 = nested.flat();
                let flatAll = nested.flat(Infinity);

                let words = ["hi js", "ok"];
                let tokens = words.flatMap((w) => w.split(" "));

                console.log(flat1);   // [1, 2, [3, 4], 5]
                console.log(flatAll); // [1, 2, 3, 4, 5]
                console.log(tokens);  // ["hi", "js", "ok"] 

Step 10: Advanced Array Patterns
    A. Frequency Counting: Array mein har element kitni baar aaya hai, ye track karne ke liye Map sabse clean aur safe rehta hai
        Ex: let nums = [2, 5, 2, 8, 5, 2];
            let freq = new Map();

            for (let i = 0; i < nums.length; i++) {
              let val = nums[i];
              let prev = freq.get(val) ?? 0;
              freq.set(val, prev + 1);
             }

            console.log(freq.get(2));  // 3
            console.log(freq.get(5));  // 2
            console.log(freq.get(8));  // 1

    B. Deduplication (Set + Spread): Duplicate values hata kar unique elements ka naya array chahiye toh Set order preserve karte hue fast deduplication deta hai. 
        Ex: let tags = ["js", "css", "js", "html", "css"];
            let uniqueTags = [...new Set(tags)];
            console.log(uniqueTags); // ["js", "css", "html"]
            console.log(tags); // ["js", "css", "js", "html", "css"]
        
    C. Two-Pointer Logic (In-Place Reverse): Do indices (left aur right) ko opposite ends se center ki taraf move karke bina extra array ke in-place reversal hota hai.
        Ex: let nums = [10, 20, 30, 40, 50];
            let left = 0;
            let right = nums.length - 1;

            while (left < right) {
              let temp = nums[left];
              nums[left] = nums[right];
              nums[right] = temp;
              left++;
              right--;
            }
            console.log(nums); 
            // ye wala mujhe smjh nii ayaa



            




                




 



            




