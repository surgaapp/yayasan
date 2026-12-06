const preset = require('@cahaya/config/tailwind.preset');
module.exports = {
  presets: [preset],
  content: ['./src/**/*.{js,ts,jsx,tsx}', '../../packages/ui/src/**/*.{js,ts,jsx,tsx}'],
};
