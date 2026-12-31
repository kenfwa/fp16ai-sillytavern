# fp16ai SillyTavern Provider

A small SillyTavern extension that adds **fp16ai (WUXIAN)** as a named Custom Provider, so you don't have to type the endpoint and model IDs by hand.

Requires SillyTavern **1.20.0** or newer (the custom provider API v1).

## Install

1. Clone this repo into SillyTavern's third-party extensions folder:

   ```bash
   cd SillyTavern/public/scripts/extensions/third-party
   git clone https://github.com/kenfwa/fp16ai-sillytavern.git
   ```

   Or install it by URL from SillyTavern's extension manager.

2. Restart SillyTavern or reload the page.
3. Open **API Connections** → **Chat Completion** → **Chat Completion Source**.
4. Pick **fp16ai (WUXIAN)** under Custom Providers.
5. Enter your fp16ai API key and click **Connect**.

The default endpoint is `https://www.fp16ai.com/v1`. If `/v1/models` discovery is unavailable for your key, pick a model from the suggestions or enter a model ID manually.

## Models

- `deepseek-v4.1-flash-1214-cyber` — DeepSeek V4.1 1214, stable
- `deepseek-v4.1-flash-1214-cyber2` — DeepSeek V4.1 1214, low-price promo
- `deepseek-v4.1-flash-1214-un` — DeepSeek V4.1 1214, budget 900K
- `glm-5.4-cyber` — GLM 5.4
- `glm-5.3-cyber` — GLM 5.3
- `glm-5.3-flash-cyber` — GLM 5.3 Flash
- `kimi-k3.1-pro-ad` — Kimi 3.1 Pro

Live prices, context limits and group availability are on the model plaza: https://www.fp16ai.com/pricing.html

## Notes

- This is a community-style provider extension, not an official SillyTavern integration.
- The extension never stores your API key. SillyTavern keeps it in its normal Chat Completion key store.
- ZRD zero retention: prompts and model outputs are not stored by fp16ai; only short-lived billing/operational metadata is kept. See https://www.fp16ai.com/legal/data-processing.html

## License

MIT
