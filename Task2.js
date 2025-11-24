// ===========================================================================================================
// Start Of Task 2-1
let BirthDateMonth = parseInt(prompt("Enter a BirthDate Month Please?"));
let BirthDateMonthOutput;

switch (BirthDateMonth) {
    case 1:
        BirthDateMonthOutput = "January";
        break;
    case 2:
        BirthDateMonthOutput = "February";
        break;
    case 3:
        BirthDateMonthOutput = "March";
        break;
    case 4:
        BirthDateMonthOutput = "April";
        break;
    case 5:
        BirthDateMonthOutput = "May";
        break;
    case 6:
        BirthDateMonthOutput = "June";
        break;
    case 7:
        BirthDateMonthOutput = "July";
        break;
    case 8:
        BirthDateMonthOutput = "August";
        break;
    case 9:
        BirthDateMonthOutput = "September";
        break;
    case 10:
        BirthDateMonthOutput = "October";
        break;
    case 11:
        BirthDateMonthOutput = "November";
        break;
    case 12:
        BirthDateMonthOutput = "December";
        break;
    default:
        BirthDateMonthOutput = "Invalid Month";
}
// console.log(`The Input: ${BirthDateMonth}`);
// console.log(`The Output: ${BirthDateMonthOutput}`);
// End Of Task 2-1
// ===========================================================================================================

//===========================================================================================================
// Start Of Task 2-2
function PatternNumber() {
    let number = 1;

    for (let i = 1; i <= 4; i++) {
        let row = ""; // store numbers for the current row

        for (let j = 1; j <= i; j++) {
            row += number + " "; // add number and a space
            number++;
        }

        console.log(row.trim()); 
    }
}

PatternNumber();
//===========================================================================================================
// End Of Task 2-2

// ===========================================================================================================
// Start Of Task 2-3
function CheckNumbersDividedOn13()
{
    let nums = []; 

    for(let i = 0 ; i < 1000 ; i++)
    {
        if(i%13==0)
        {
            nums.push(i);
        }
    }

    return nums;
}
// console.log(CheckNumbersDividedOn13());
// End Of Task 2-3
// ===========================================================================================================



//===========================================================================================================
// Start Of Task 2-4
function Multiplication2(Number1,Number2)
{
    
}
//===========================================================================================================
// End Of Task 2-4

// ===========================================================================================================
// Start Of Task 2-5
function CalculateTriangleArea(Base,Height)
{
    return 0.5*Base*Height;
}
// End Of Task 2-5
// ===========================================================================================================


// ===========================================================================================================
// Start Of Task 2-6
function IspandigitalNumber(OriginalNumber) 
{
    let SourceNumber= OriginalNumber.toString();

    for(let i=0;i<=9;i++)
    {
        if(!SourceNumber.includes(i.toString()))
            return false;
    }

    return true;
}

// console.log(IspandigitalNumber(98140723568910)); // true
// console.log(IspandigitalNumber(9814023568910)); // false

// End Of Task 2-6
// ===========================================================================================================

// ===========================================================================================================
// Start Of Task 2-7
let FavoriteDrink=prompt("Enter your favorite drink ?");
let Price=0;

switch(FavoriteDrink)
{
    case "Apple":
        Price=10;
        break;

    case "Banana":
        Price=20;
        break;
        
    case "Straubary":
        Price=27;
        break;

    case "Orange":
        Price=35;
        break;

    default:
        Price=0;
        console.log("We dont have this option :-(");
}

// console.log(`The Favorite Drink ${FavoriteDrink} Price ${Price}`);
// Start Of Task 2-7
// ===========================================================================================================

// ===========================================================================================================
// Start Of Task 2-8
function FullName(FirstName, LastName)
{
    return FirstName+ " "+ LastName;
}
// console.log(FullName("Mohammed","Ahmad"));
// End Of Task 2-8
// ===========================================================================================================
0
