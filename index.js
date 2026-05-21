const axios = require('axios');

class EthGasTracker {
  constructor(apiKey = null) {
    this.apiKey = apiKey;
    this.baseUrl = 'https://api.etherscan.io/api';
  }

  async getCurrentGasPrice() {
    try {
      const response = await axios.get(this.baseUrl, {
        params: {
          module: 'gastracker',
          action: 'gasoracle',
          apikey: this.apiKey || 'YourApiKeyToken'
        }
      });

      if (response.data.status === '1') {
        return {
          safe: parseInt(response.data.result.SafeGasPrice),
          standard: parseInt(response.data.result.ProposeGasPrice),
          fast: parseInt(response.data.result.FastGasPrice),
          timestamp: Date.now()
        };
      }

      throw new Error('Failed to fetch gas prices');
    } catch (error) {
      throw new Error(`Gas price fetch error: ${error.message}`);
    }
  }

  async getGasEstimate(gasLimit = 21000) {
    const prices = await this.getCurrentGasPrice();

    return {
      safe: {
        gwei: prices.safe,
        eth: (prices.safe * gasLimit) / 1e9,
        usd: null
      },
      standard: {
        gwei: prices.standard,
        eth: (prices.standard * gasLimit) / 1e9,
        usd: null
      },
      fast: {
        gwei: prices.fast,
        eth: (prices.fast * gasLimit) / 1e9,
        usd: null
      }
    };
  }

  formatGasPrice(price) {
    return `${price.gwei} Gwei (${price.eth.toFixed(6)} ETH)`;
  }

  async watchGasPrice(threshold, callback, interval = 30000) {
    const check = async () => {
      try {
        const prices = await this.getCurrentGasPrice();

        if (prices.standard <= threshold) {
          callback(prices);
        }
      } catch (error) {
        console.error('Watch error:', error.message);
      }
    };

    await check();
    return setInterval(check, interval);
  }
}

module.exports = EthGasTracker;
