// 1. Iterative Fibonacci function
function fibs(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];
    
    const sequence = [0, 1];
    
    for (let i = 2; i < n; i++) {
        const nextFib = sequence[i - 1] + sequence[i - 2];
        sequence.push(nextFib);
    }
    
    return sequence;
}

// 2. Recursive Fibonacci function
function fibsRec(n) {
    console.log("This was printed recursively");
    
    // Base cases
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];
    
    // Recursive case: get the previous sequence and add the next Fibonacci number
    const prevSequence = fibsRec(n - 1);
    const nextFib = prevSequence[prevSequence.length - 1] + prevSequence[prevSequence.length - 2];
    
    return [...prevSequence, nextFib];
}

// Alternative recursive approach (more efficient for understanding recursion)
function fibsRecAlt(n) {
    console.log("This was printed recursively (alternative approach)");
    
    // Helper function to generate Fibonacci sequence recursively
    function generateFibs(count, sequence = [0, 1]) {
        if (count <= 0) return [];
        if (count === 1) return [0];
        if (count === 2) return [0, 1];
        if (sequence.length >= count) return sequence.slice(0, count);
        
        const nextFib = sequence[sequence.length - 1] + sequence[sequence.length - 2];
        return generateFibs(count, [...sequence, nextFib]);
    }
    
    return generateFibs(n);
}

// 3. Test both versions of Fibonacci functions
console.log("=== TESTING FIBONACCI FUNCTIONS ===\n");

console.log("Testing fibs (iterative):");
console.log("fibs(8):", fibs(8));
console.log("fibs(0):", fibs(0));
console.log("fibs(1):", fibs(1));
console.log("fibs(2):", fibs(2));
console.log("fibs(15):", fibs(15));

console.log("\n" + "=".repeat(50) + "\n");

console.log("Testing fibsRec (recursive):");
console.log("fibsRec(8):", fibsRec(8));

console.log("\n" + "=".repeat(50) + "\n");

console.log("Testing fibsRecAlt (alternative recursive approach):");
console.log("fibsRecAlt(8):", fibsRecAlt(8));

console.log("\n" + "=".repeat(50) + "\n");

// 4. Merge Sort Implementation
function mergeSort(arr) {
    // Base case: arrays with 0 or 1 element are already sorted
    if (arr.length <= 1) {
        return arr;
    }
    
    // Divide: split the array into two halves
    const mid = Math.floor(arr.length / 2);
    const left = arr.slice(0, mid);
    const right = arr.slice(mid);
    
    // Conquer: recursively sort both halves
    const sortedLeft = mergeSort(left);
    const sortedRight = mergeSort(right);
    
    // Combine: merge the sorted halves
    return merge(sortedLeft, sortedRight);
}

// Helper function to merge two sorted arrays
function merge(left, right) {
    let result = [];
    let leftIndex = 0;
    let rightIndex = 0;
    
    // Compare elements from both arrays and add the smaller one to result
    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] <= right[rightIndex]) {
            result.push(left[leftIndex]);
            leftIndex++;
        } else {
            result.push(right[rightIndex]);
            rightIndex++;
        }
    }
    
    // Add remaining elements from left array (if any)
    while (leftIndex < left.length) {
        result.push(left[leftIndex]);
        leftIndex++;
    }
    
    // Add remaining elements from right array (if any)
    while (rightIndex < right.length) {
        result.push(right[rightIndex]);
        rightIndex++;
    }
    
    return result;
}

// Test Merge Sort
console.log("=== TESTING MERGE SORT ===\n");

const testArray1 = [3, 2, 1, 13, 8, 5, 0, 1];
const testArray2 = [105, 79, 100, 110];
const testArray3 = [64, 34, 25, 12, 22, 11, 90];
const testArray4 = [5];
const testArray5 = [];
const testArray6 = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5];

console.log("Original:", testArray1);
console.log("Sorted:  ", mergeSort(testArray1));
console.log();

console.log("Original:", testArray2);
console.log("Sorted:  ", mergeSort(testArray2));
console.log();

console.log("Original:", testArray3);
console.log("Sorted:  ", mergeSort(testArray3));
console.log();

console.log("Original:", testArray4);
console.log("Sorted:  ", mergeSort(testArray4));
console.log();

console.log("Original:", testArray5);
console.log("Sorted:  ", mergeSort(testArray5));
console.log();

console.log("Original:", testArray6);
console.log("Sorted:  ", mergeSort(testArray6));

console.log("\n" + "=".repeat(50) + "\n");

// Additional testing with various lengths for Fibonacci
console.log("=== ADDITIONAL FIBONACCI TESTS ===\n");

const fibLengths = [3, 5, 10, 12];

fibLengths.forEach(length => {
    console.log(`\nTesting with length ${length}:`);
    console.log(`Iterative: ${JSON.stringify(fibs(length))}`);
    console.log("Recursive output:");
    const recursiveResult = fibsRec(length);
    console.log(`Result: ${JSON.stringify(recursiveResult)}`);
    console.log("Match:", JSON.stringify(fibs(length)) === JSON.stringify(recursiveResult));
});

// Performance comparison for larger numbers (iterative vs recursive)
console.log("\n=== PERFORMANCE COMPARISON ===\n");

function timeFunction(func, arg, name) {
    const start = performance.now();
    const result = func(arg);
    const end = performance.now();
    console.log(`${name} (n=${arg}): ${(end - start).toFixed(4)}ms`);
    return result;
}

console.log("Comparing performance for n=20:");
const iterativeResult = timeFunction(fibs, 20, "Iterative");
// Note: Recursive version will be much slower for larger numbers
// Commenting out to avoid excessive console output
// const recursiveResult = timeFunction(fibsRec, 20, "Recursive");

console.log("\nFirst 20 Fibonacci numbers (iterative):");
console.log(iterativeResult);