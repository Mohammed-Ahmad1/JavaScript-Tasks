let fullName = "Mohammed Ahmad"; 

console.log("Original:", `"${fullName}"`);
console.log("trim():", `"${fullName.trim()}"`); // will not works , due to ther are not white spaces in the string at all
console.log("trimStart():", `"${fullName.trimStart()}"`); // // will not works , due to ther are not white spaces in the string on the left 
console.log("trimEnd():", `"${fullName.trimEnd()}"`); // will not works , due to ther are not white spaces in the string on the right
console.log("charAt(0):", fullName.charAt(4));
console.log("charCodeAt(2):", fullName.charCodeAt(3));
console.log("length:", fullName.length); 
console.log("replace('Ahmad', 'Ali'):", fullName.replace('Ahmad', 'Ali'));
console.log("replaceAll('Mohammed', 'Ali'):", fullName.replaceAll('Mohammed', 'Ali'));
console.log("toUpperCase():", fullName.toUpperCase());
console.log("toLowerCase():", fullName.toLowerCase());
console.log("concat():", fullName.concat(' ', 'Ali'));
console.log("indexOf('Ahmad'):", fullName.indexOf('Ahmad'));
console.log("lastIndexOf('m'):", fullName.lastIndexOf('m'));
console.log("includes('Ahmad'):", fullName.includes('Ahmad'));
console.log("startsWith('Mo'):", fullName.startsWith('Mo'));
console.log("endsWith('Ahmad  '):", fullName.endsWith('Ahmad  '));
console.log("slice(2, 10):", fullName.slice(2, 10));  // slice(start, end) → extracts part of string, can use negative indexes
console.log("substring(2, 10):", fullName.substring(2, 10)); // substring(start, end) → similar to slice, but doesn't accept negative indexes
console.log("substr(2, 8):", fullName.substr(2, 8)); // substr(start, length) → extracts substring from start with given length







// 4️⃣ padStart() → pads string at the start to reach given length
console.log("padStart(20, '*'):", `"${fullName.trim().padStart(20, '*')}"`);

// 5️⃣ padEnd() → pads string at the end to reach given length
console.log("padEnd(20, '*'):", `"${fullName.trim().padEnd(20, '*')}"`);


// 8️⃣ split() → splits string into array by separator
console.log("split(' '):", fullName.trim().split(' ')); // ['Mohammed', 'Ahmad']


// 2️⃣0️⃣ search() → returns index of match for regex
console.log("search('Ahmad'):", fullName.search('Ahmad'));

// 2️⃣1️⃣ match() → returns array of matches for regex
console.log("match(/[aA]/g):", fullName.match(/[aA]/g));

// 2️⃣2️⃣ matchAll() → returns iterator of all matches
console.log("matchAll(/[aA]/g):", [...fullName.matchAll(/[aA]/g)]);

