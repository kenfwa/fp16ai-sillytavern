let registration = null;

const MODELS = [
  { id: 'deepseek-v4.1-flash-1214-cyber', label: 'DeepSeek V4.1 1214 · Stable' },
  { id: 'deepseek-v4.1-flash-1214-cyber2', label: 'DeepSeek V4.1 1214 · Low-price promo' },
  { id: 'deepseek-v4.1-flash-1214-un', label: 'DeepSeek V4.1 1214 · Budget 900K' },
  { id: 'glm-5.4-cyber', label: 'GLM 5.4' },
  { id: 'glm-5.3-cyber', label: 'GLM 5.3' },
  { id: 'glm-5.3-flash-cyber', label: 'GLM 5.3 Flash' },
  { id: 'kimi-k3.1-pro-ad', label: 'Kimi 3.1 Pro' }
];

export function onActivate() {
  if (registration) return;

  const context = SillyTavern.getContext();
  if (!context.customProviders || context.customProviders.apiVersion !== 1) return;

  registration = context.customProviders.register('fp16ai', {
    label: 'fp16ai (WUXIAN)',
    defaults: {
      custom_url: 'https://www.fp16ai.com/v1',
      custom_model: 'deepseek-v4.1-flash-1214-cyber'
    },
    models: {
      mode: 'discover',
      suggestions: MODELS
    },
    auth: {
      mode: 'bearer',
      required: true
    },
    documentationUrl: 'https://www.fp16ai.com/docs/',
    supportUrl: 'https://www.fp16ai.com/support/',
    note: 'Create an API key in the fp16ai console, then paste it here.'
  });
}

export function onDisable() {
  if (registration) {
    registration.unregister();
    registration = null;
  }
}
