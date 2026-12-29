const accountId = 144553
let accountEmail = "test@gmail.com"
var accountPassword = "12345"
accountCity = "Jaipur"

accountEmail = "hihi@gmail.com"
accountPassword = "1212121"
accountCity = "Mumbai"
let accountState;
// accountId = 2

console.log(accountId);
console.table([accountId, accountEmail, accountPassword, accountCity, accountState])

/*
Prefer not to use var because of issue in block scope and functional scope
*/