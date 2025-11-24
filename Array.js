//1
let CorrectArrNumber=[ 1,7 ,9 , 45] ;
let CorrectArrStrings= ["Str","alex","moh",'the','fox' ,'over', lazy, 'dog'];

//2
var fruits=["Tomato","Banana","Watermelon"]
console.log("The Index Of Banana Is :"+fruits.indexOf("Banana")); // 1
console.log("The Index Of Banana Is :"+fruits.indexOf("Tomato")); //0

//3
let FavoriteFood = ["Pizza", "Mansaf", "Burger", "Pasta", "Ice Cream"];
let FavoriteSport = ["Football", "Basketball", "Swimming"];
let FavoriteMovie = ["Inception", "Avatar", "John Wick", "Titanic"];
console.log("Favorite Food:", FavoriteFood);
console.log("Favorite Sport:", FavoriteSport);
console.log("Favorite Movie:", FavoriteMovie);



// 4
function firstOfArray(ArrayParam)
{
    return ArrayParam.slice(0)[0];
}
console.log("firstOfArray([1,4,5]):", firstOfArray([1,4,5]));
console.log("firstOfArray(['t','u','g','x']):", firstOfArray(["t","u","g","x"]));


//5
function lastOfArray(ArrayParam)
{
      return ArrayParam.slice(-1)[0];
}
console.log("lastOfArray([1,4,5]):", lastOfArray([1,4,5]));
console.log("lastOfArray(['t','u','g','x']):", lastOfArray(["t","u","g","x"]));



//6
var array = [0, 5, 7, 9];
// Remove the first element (0) → shift
array.shift(); 
// Remove the last element (9) temporarily → pop
let last = array.pop(); 
// Add new elements at the start → unshift
array.unshift(1, 3, 4); 
// Add new elements at the end → push
array.push(6, 8, last, 10);
// Optional: reorder if needed
array.sort((a, b) => a - b); 
// Final array
console.log(array);


//7
var array2 = [5, 9, -7, 3.5];
console.log("Original array:", array2);

// push → add to end
let pushResult = array2.push(10);
console.log("After push(10):", array2, "| Returned:", pushResult);

// unshift → add to start
let unshiftResult = array2.unshift(1);
console.log("After unshift(1):", array2, "| Returned:", unshiftResult);

// pop → remove last
let popResult = array2.pop();
console.log("After pop():", array2, "| Returned:", popResult);

// shift → remove first
let shiftResult = array2.shift();
console.log("After shift():", array2, "| Returned:", shiftResult);


//8
function middleOfArray(ArrayParam)
{
    if(ArrayParam.length%2!=0)
    {
       return ArrayParam[parseInt(ArrayParam.length / 2)];
    } 
        return [
            ArrayParam[(ArrayParam.length / 2) - 1],
            ArrayParam[(ArrayParam.length / 2)]
        ];
}

console.log("middleOfArray([1,4,5]):", middleOfArray([1,4,5]));
console.log("middleOfArray(['t','u','g','x']):", middleOfArray(["t","u","g","x"]));




//9
var animals = ['cat', 'ele', 'bird'];
// Replace elements using assignment
animals[0] = 'zebra';
animals[1] = 'elephant';

// Remove the last element to match the desired array length
animals.length = 2;
console.log(animals); // ['zebra', 'elephant']









//10
function IndexOfArray(Arr,Index)
{
    return Arr[Index];
}
function indexOfArray(Arr, Index){ return Arr[Index]; }
console.log("indexOfArray([1,2,3,8,9],3):", indexOfArray([1,2,3,8,9],3));



//11
function arrayExceptLast(arr) 
{
    // slice is the function that will cut the array on MDN
    // slice from index 0 up to the last element (exclusive)
    return arr.slice(0, -1);
}
function arrayExceptLast(arr){ return arr.slice(0,-1); }
console.log("arrayExceptLast([1,2,3,8,9]):", arrayExceptLast([1,2,3,8,9]));





// 12
function addToEnd(ArrayParam,Value)
{
    ArrayParam.push(Value);
    return ArrayParam;
}

function addToEnd(ArrayParam, Value){ ArrayParam.push(Value); return ArrayParam; }
console.log("addToEnd([1,2,3,8,9],55):", addToEnd([1,2,3,8,9],55));



//13
function SumArrayUsingForLoop(ArrayParam)
{
    let Sum=0;
    for(let i=0;i<ArrayParam.length;i++)
    {
        Sum+=ArrayParam[i];
    }
    return Sum;
}

function sumArrayFor(ArrayParam){ let sum=0; for(let i=0;i<ArrayParam.length;i++) sum+=ArrayParam[i]; return sum; }
function sumArrayWhile(ArrayParam){ let sum=0,i=0; while(i<ArrayParam.length){sum+=ArrayParam[i];i++;} return sum; }
console.log("sumArrayFor([1,2,3,8,9]):", sumArrayFor([1,2,3,8,9]));
console.log("sumArrayWhile([1,2,3,8,9]):", sumArrayWhile([1,2,3,8,9]));




function SumArrayUsingWhileLoop(ArrayParam)
{
    let Sum=0;
    let Index=0;
    while (Index < ArrayParam.length) 
    {
        Sum+=ArrayParam[Index];
        Index++;
    }
    return Sum;
}


//14
function minInArrayUsingForLoop(ArrayParam)
{
    let MinItem=ArrayParam[0];
    for(let i=1;i<ArrayParam.length;i++)
    {
        if(ArrayParam[i]<MinItem)
            MinItem=ArrayParam[i];
    }

    return MinItem;
}



function minArrayFor(ArrayParam){ let min=ArrayParam[0]; for(let i=1;i<ArrayParam.length;i++) if(ArrayParam[i]<min) min=ArrayParam[i]; return min; }
function minArrayWhile(ArrayParam){ let min=ArrayParam[0],i=0; while(i<ArrayParam.length){if(ArrayParam[i]<min) min=ArrayParam[i]; i++;} return min; }
console.log("minArrayFor([1,2,3,8,9]):", minArrayFor([1,2,3,8,9]));
console.log("minArrayWhile([1,2,3,8,9]):", minArrayWhile([1,2,3,8,9]));



function minInArrayWhileLoop(ArrayParam)
{
    let MinItem=ArrayParam[0];
    let Index=0;
    while (Index < ArrayParam.length) 
    {
        if(ArrayParam[Index+1]<MinItem)
            MinItem=ArrayParam[i];
        
           Index++;
    }

    return MinItem;
}


//15
function removeFromArrayUsingForLoop(ArrayParam,Element)
{
    for(let i=0;i<ArrayParam.length;i++)
    {
        if(ArrayParam[i]==Element)
        {
            ArrayParam.splice(i, 1);  
               i--; 
        }
    }

    return ArrayParam;
}



function removeFromArrayFor(ArrayParam,Element){ for(let i=0;i<ArrayParam.length;i++){if(ArrayParam[i]==Element){ArrayParam.splice(i,1);i--;}} return ArrayParam; }
function removeFromArrayWhile(ArrayParam,Element){ let i=0; while(i<ArrayParam.length){if(ArrayParam[i]==Element){ArrayParam.splice(i,1); i--; } i++;} return ArrayParam; }
console.log("removeFromArrayFor([1,2,3,8,9],8):", removeFromArrayFor([1,2,3,8,9],8));
console.log("removeFromArrayWhile([1,2,3,8,9],8):", removeFromArrayWhile([1,2,3,8,9],8));

function removeFromArrayUsingForLoop(ArrayParam,Element)
{
    let index=0;
    while (index < ArrayParam.length) 
    {
        if(ArrayParam[index]==Element)
        {
            ArrayParam.splice(index, 1);  
            index--;
        }
        index++;
    }

    return ArrayParam;
}

//16
function oddArrayUsingForLoop(ArrayParam)
{
    let OddArray=[];
    for (let i=0;i<ArrayParam.length;i++)
    {
        if(ArrayParam[i]%2!=0)
        {
            OddArray.push(ArrayParam[i]);
        }
    }

    return OddArray;
}



function oddArrayFor(ArrayParam){ let arr=[]; for(let i=0;i<ArrayParam.length;i++) if(ArrayParam[i]%2!=0) arr.push(ArrayParam[i]); return arr; }
function oddArrayWhile(ArrayParam){ let arr=[],i=0; while(i<ArrayParam.length){if(ArrayParam[i]%2!=0) arr.push(ArrayParam[i]); i++;} return arr; }
console.log("oddArrayFor([1,2,3,8,9]):", oddArrayFor([1,2,3,8,9]));
console.log("oddArrayWhile([1,2,3,8,9]):", oddArrayWhile([1,2,3,8,9]));


function oddArrayUsingWhileLoop(ArrayParam)
{
    let OddArray=[];
    let Index=0;
    while(Index<ArrayParam.length)
    {
         if(ArrayParam[Index]%2!=0)
        {
            OddArray.push(ArrayParam[Index]);
        }
        Index++;
    }
    return OddArray;
}

//17
function aveArrayUsingForLoope(ArrayParam) {
    let sum = 0; 
    for (let i = 0; i < ArrayParam.length; i++) {
        sum += ArrayParam[i]; 
    }

    return (sum / ArrayParam.length);
}


function aveArrayFor(ArrayParam){ let sum=0; for(let i=0;i<ArrayParam.length;i++) sum+=ArrayParam[i]; return sum/ArrayParam.length; }
function aveArrayWhile(ArrayParam){ let sum=0,i=0; while(i<ArrayParam.length){sum+=ArrayParam[i];i++;} return sum/ArrayParam.length; }
console.log("aveArrayFor([1,2,3,8,9]):", aveArrayFor([1,2,3,8,9]));
console.log("aveArrayWhile([1,2,3,8,9]):", aveArrayWhile([1,2,3,8,9]));

function aveArrayUsingWhileLoop(arr) 
{
    let sum = 0;   
    let Index = 0;     

    while (Index < arr.length) 
    {
        sum += arr[Index]; 
        Index++;           
    }

    return (sum / arr.length);
}


//18
function shorterInArray(ArrayParam)
{
    let MinString=ArrayParam[0];

    for(let i=1;i<ArrayParam.length;i++)
    {
        if(ArrayParam[i].length<MinString.length)
        {
            MinString=ArrayParam[i];
        }
    }

    return MinString;
}

function shorterInArray(ArrayParam){ let min=ArrayParam[0]; for(let i=1;i<ArrayParam.length;i++) if(ArrayParam[i].length<min.length) min=ArrayParam[i]; return min; }
console.log("shorterInArray(['alex','mercer','madrasa','rashed2','emad','hala']):", shorterInArray(["alex","mercer","madrasa","rashed2","emad","hala"]));



//19
function repeatChar(Mystring,MyChar)
{
    let MyCharCounter=0;
    for(let i=0;i<Mystring.length;i++)
    {
        if(Mystring[i]==MyChar)
        {
            MyCharCounter++;
        }
    }

    return MyCharCounter;
}

function repeatChar(str,char){ let count=0; for(let i=0;i<str.length;i++) if(str[i]==char) count++; return count; }
console.log("repeatChar('alex mercer madrasa rashed2 emad hala','a'):", repeatChar("alex mercer madrasa rashed2 emad hala","a"));


//20
function evenIndexOddLength(MystringArr)
{
    let NewArr=[];

    for(let i=0;i<MystringArr.length;i++)
    {
        if(MystringArr[i].length%2!=0&&i%2==0)
        {
            NewArr.push(MystringArr[i])
        }
    }

    return NewArr;
}



function evenIndexOddLength(arr){ let res=[]; for(let i=0;i<arr.length;i++) if(i%2==0 && arr[i].length%2!=0) res.push(arr[i]); return res; }
console.log("evenIndexOddLength(['alex','mercer','madrasa','rashed2','emad','hala']):", evenIndexOddLength(["alex","mercer","madrasa","rashed2","emad","hala"]));


//21 
function powerElementIndex(ArrNumbers)
{
   let NewArr=[];

    for(let i=0;i<ArrNumbers.length;i++)
    {
        NewArr.push(ArrNumbers[i]**i);
    }

    return NewArr;
}

function powerElementIndex(arr){ let res=[]; for(let i=0;i<arr.length;i++) res.push(arr[i]**i); return res; }
console.log("powerElementIndex([44,5,4,3,2,10]):", powerElementIndex([44,5,4,3,2,10]));



//22
function evenNumberEvenIndex(arr) 
{
    let NewArr = []; 

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 == 0 && i % 2 == 0) 
        {
            NewArr.push(arr[i]); 
        }
    }

    return NewArr;
}


function evenNumberEvenIndex(arr){ let res=[]; for(let i=0;i<arr.length;i++) if(i%2==0 && arr[i]%2==0) res.push(arr[i]); return res; }
console.log("evenNumberEvenIndex([5,2,2,1,8,66,55,77,34,9,55,1]):", evenNumberEvenIndex([5,2,2,1,8,66,55,77,34,9,55,1]));











