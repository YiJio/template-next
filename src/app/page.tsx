// packages
import Link from 'next/link';
// css
import styles from './page.module.css';

export default function Home() {
	return (
		<div className={styles.page}>
			<main className={styles.main}>
				<h1>PROJECT</h1>
				<nav>
					<Link href='/auth/signin'>Sign in</Link> | <Link href='/items'>Items</Link> | <Link href='/path1'>Path1</Link>
				</nav>
			</main>
		</div>
	);
}
