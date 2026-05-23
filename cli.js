#!/usr/bin/env node

const EthGasTracker = require('./index');
const chalk = require('chalk');

const args = process.argv.slice(2);
const command = args[0];

const tracker = new EthGasTracker(process.env.ETHERSCAN_API_KEY);

async function displayGasPrices() {
  try {
    console.log(chalk.cyan('\n⛽ Ethereum Gas Prices\n'));

    const prices = await tracker.getCurrentGasPrice();

    console.log(chalk.green('🐢 Safe:     ') + chalk.white(`${prices.safe} Gwei`));
    console.log(chalk.yellow('⚡ Standard: ') + chalk.white(`${prices.standard} Gwei`));
    console.log(chalk.red('🚀 Fast:     ') + chalk.white(`${prices.fast} Gwei`));

    console.log(chalk.gray(`\nUpdated: ${new Date().toLocaleTimeString()}\n`));
  } catch (error) {
    console.error(chalk.red('Error:'), error.message);
    process.exit(1);
  }
}

async function estimateTransaction() {
  const gasLimit = parseInt(args[1]) || 21000;

  try {
    console.log(chalk.cyan(`\n💸 Transaction Cost Estimate (${gasLimit} gas)\n`));

    const estimate = await tracker.getGasEstimate(gasLimit);

    console.log(chalk.green('Safe:     ') + tracker.formatGasPrice(estimate.safe));
    console.log(chalk.yellow('Standard: ') + tracker.formatGasPrice(estimate.standard));
    console.log(chalk.red('Fast:     ') + tracker.formatGasPrice(estimate.fast));
    console.log();
  } catch (error) {
    console.error(chalk.red('Error:'), error.message);
    process.exit(1);
  }
}

async function watchGas() {
  const threshold = parseInt(args[1]);

  if (!threshold) {
    console.error(chalk.red('Usage: eth-gas watch <threshold_gwei>'));
    process.exit(1);
  }

  console.log(chalk.cyan(`\n👀 Watching for gas prices below ${threshold} Gwei...\n`));

  tracker.watchGasPrice(threshold, (prices) => {
    console.log(chalk.green('✅ Alert!'), `Gas price is ${prices.standard} Gwei`);
  });
}

function showHelp() {
  console.log(`
${chalk.cyan('eth-gas')} - Ethereum Gas Price Tracker

${chalk.yellow('Usage:')}
  eth-gas                    Show current gas prices
  eth-gas estimate [limit]   Estimate transaction cost (default: 21000 gas)
  eth-gas watch <threshold>  Watch for gas prices below threshold
  eth-gas help               Show this help

${chalk.yellow('Examples:')}
  eth-gas
  eth-gas estimate 50000
  eth-gas watch 30

${chalk.yellow('Environment:')}
  ETHERSCAN_API_KEY          Optional Etherscan API key
`);
}

(async () => {
  switch (command) {
    case 'estimate':
      await estimateTransaction();
      break;
    case 'watch':
      await watchGas();
      break;
    case 'help':
    case '--help':
    case '-h':
      showHelp();
      break;
    default:
      await displayGasPrices();
  }
})();
