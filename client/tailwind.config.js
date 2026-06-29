export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1976D2',
        secondary: '#00BFA5',
        surface: '#F7FAFC',
        card: '#ffffff',
      },
      boxShadow: {
        soft: '0 15px 30px rgba(25, 118, 210, 0.08)',
      },
    },
  },
  plugins: [],
};
