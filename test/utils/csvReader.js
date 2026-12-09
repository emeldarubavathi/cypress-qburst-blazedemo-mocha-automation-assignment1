
const fs = require('fs');
const path = require('path');

function readPassenger() {

    const filePath = path.join(
        __dirname,
        '../data/passenger.csv'
    );

    const fileContent = fs.readFileSync(
        filePath,
        'utf8'
    );

    const lines = fileContent.trim().split(/\r?\n/);

    const headers = lines[0].split(',');
    const values = lines[1].split(',');

    const passenger = {};

    headers.forEach((header, index) => {
        passenger[header] = values[index];
    });

    return passenger;
}

// Export the function
module.exports = {
    readPassenger: readPassenger
};
