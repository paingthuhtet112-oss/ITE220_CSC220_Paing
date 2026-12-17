const chalk = require("chalk");
const { celsiusToF, fToCelsius } = require("./converter");

console.log(chalk.green(`25°C = ${celsiusToF(25)}°F`));
console.log(chalk.yellow(`100°C = ${celsiusToF(100)}°F`));
console.log(chalk.cyan(`98.6°F = ${fToCelsius(98.6)}°C`));
