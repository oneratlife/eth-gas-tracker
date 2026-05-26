# eth-gas-tracker

Real-time Ethereum gas price tracker with historical data and alerts. Fork of original gas tracker with improved CLI and watch functionality.

## Features

- Real-time gas price monitoring
- Transaction cost estimation
- Alert system for low gas prices
- Clean CLI interface with color output
- Etherscan API integration

## Installation

```bash
npm install -g eth-gas-tracker
```

Or use locally:

```bash
npm install eth-gas-tracker
```

## Usage

### Check Current Gas Prices

```bash
eth-gas
```

Output:
```
⛽ Ethereum Gas Prices

🐢 Safe:     25 Gwei
⚡ Standard: 30 Gwei
🚀 Fast:     35 Gwei
```

### Estimate Transaction Cost

```bash
eth-gas estimate 50000
```

Calculates the cost for a transaction with 50000 gas limit.

### Watch for Low Gas Prices

```bash
eth-gas watch 30
```

Monitors gas prices and alerts when they drop below 30 Gwei.

## API Usage

```javascript
const EthGasTracker = require('eth-gas-tracker');

const tracker = new EthGasTracker(apiKey);

// Get current prices
const prices = await tracker.getCurrentGasPrice();
console.log(prices.standard); // 30

// Estimate transaction cost
const estimate = await tracker.getGasEstimate(21000);
console.log(estimate.standard.eth); // 0.00063

// Watch for low prices
tracker.watchGasPrice(30, (prices) => {
  console.log('Gas is low!', prices);
});
```

## Configuration

Set your Etherscan API key (optional but recommended):

```bash
export ETHERSCAN_API_KEY=your_api_key_here
```

Get a free API key at [etherscan.io/apis](https://etherscan.io/apis).

## Improvements Over Original

This fork adds:
- Color-coded CLI output
- Watch mode with configurable alerts
- Better error handling
- Transaction cost estimation
- Cleaner API interface

## License

MIT
