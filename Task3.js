// Start Of Task 3-1
//------------------------------------------------------------------------------------------------- 
function tellFortune({ NumberOfChildren, PartnerName, GeographicLocation, JobTitle }) {
    console.log(`You will be ${JobTitle} in ${GeographicLocation}, 
        and married to ${PartnerName}, with ${NumberOfChildren} kids`);
}

tellFortune({ NumberOfChildren: 4, PartnerName: "Maria", GeographicLocation: "Jordan", JobTitle: "Software Developer" });
// Start Of Task 3-1 
//-------------------------------------------------------------------------------------------------


//-------------------------------------------------------------------------------------------------
// Start Of Task 3-2 
function CalculateDogAge(PuppyAge) 
{
    const dogYears = puppyAge * 7;
    console.log(`Your doggie is ${dogYears} years old in dog years!`);
}

calculateDogAge(1);  // Output: "Your doggie is 7 years old in dog years!"
// End Of Task 3-2
//-------------------------------------------------------------------------------------------------