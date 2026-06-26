const yargs = require('yargs/yargs');
const { hideBin } = require("yargs/helpers");
const chalk = require('chalk');

const weatherData = {
    "Chicago": {
        temperature: "68",
        condition: "Windy",
    },

    "St Louis": {
        condition: "Rainy",
        temperature: "55",
    },

    "New York": {
        condition: "Sunny",
        temperature: "81",
    },
}

const argv = yargs(hideBin(process.argv))
    .option("city", {
        describe: "cityName",
        type: "string",
    })
    .help()
    .argv;

const city = argv.city;

function weatherDetails(cityName) {
    if (weatherData[cityName]) {
        console.log(chalk.green.bold("City: ") + chalk.yellow(cityName));
        console.log(chalk.cyan(`Temperature: ${weatherData[cityName].temperature}`));
        console.log(chalk.cyan(`Condition: ${weatherData[cityName].condition}`));
    } else {
        console.log(chalk.red(`The weather report is not available for the city you have chosen.`));
    }
}

weatherDetails(city);

/*

The purpose of the package.json file in your project is to store
the metadata of your project, manage the dependencies that you are using, and 
specify scripts for automating tasks.

Node_modules should not be included version control they are too large and 
they cannot be added to GitHub.

When running npm install, npm reads your package.json and copies the dependency tree 
and it builds a local node_modules folder to download the libraries.
*/