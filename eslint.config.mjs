// packages
import coreWebVitals from 'eslint-config-next/core-web-vitals';
import typescript from 'eslint-config-next/typescript';

const eslintConfig = [
	{ ignores: ['.next', 'out', 'build', 'next-env.d.ts'] },
	...coreWebVitals,
	...typescript,
	{
		rules: {
			// the utils accept any value on purpose
			'@typescript-eslint/no-explicit-any': 'off',
		},
	},
];

export default eslintConfig;
