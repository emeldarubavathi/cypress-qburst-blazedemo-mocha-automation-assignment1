
const csvReader = require('./test/utils/csvReader');

const passenger = csvReader.readPassenger();

console.log('Passenger Details:');
console.log(passenger);
    