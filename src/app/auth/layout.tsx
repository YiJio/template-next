// only use layout for this if different layout from main
export default function AuthLayout({ children }: { children: React.ReactNode }) {
	return <main>{children}</main>;
}
