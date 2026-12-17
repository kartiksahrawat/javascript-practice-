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
            }




