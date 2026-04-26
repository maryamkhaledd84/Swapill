import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
    darkMode: "class",
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		colors: {
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		fontFamily: {
  			display: ['Space Grotesk', 'sans-serif'],
  			body: ['DM Sans', 'sans-serif']
  		},
  		animation: {
  			'fade-up': 'fadeUp 0.6s ease-out both',
  			'fade-in': 'fadeIn 0.35s ease-out both',
  			'slide-right': 'slideR 0.4s ease-out both',
  			'glow': 'glow 3s ease-in-out infinite',
  			'blob': 'blob 9s ease-in-out infinite',
  			'shake': 'shake 0.4s ease',
  			'gradient-move': 'gradM 4s ease infinite'
  		},
  		keyframes: {
  			fadeUp: {
  				from: { opacity: '0', transform: 'translateY(28px)' },
  				to: { opacity: '1', transform: 'translateY(0)' }
  			},
  			fadeIn: {
  				from: { opacity: '0' },
  				to: { opacity: '1' }
  			},
  			slideR: {
  				from: { opacity: '0', transform: 'translateX(24px)' },
  				to: { opacity: '1', transform: 'translateX(0)' }
  			},
  			glow: {
  				'0%, 100%': { boxShadow: '0 0 18px rgba(139,92,246,0.25)' },
  				'50%': { boxShadow: '0 0 36px rgba(139,92,246,0.5)' }
  			},
  			blob: {
  				'0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
  				'50%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' }
  			},
  			shake: {
  				'0%, 100%': { transform: 'translateX(0)' },
  				'25%': { transform: 'translateX(-6px)' },
  				'75%': { transform: 'translateX(6px)' }
  			},
  			gradM: {
  				'0%': { backgroundPosition: '0% 50%' },
  				'50%': { backgroundPosition: '100% 50%' },
  				'100%': { backgroundPosition: '0% 50%' }
  			}
  		}
  	}
  },
  plugins: [tailwindcssAnimate],
};
export default config;
