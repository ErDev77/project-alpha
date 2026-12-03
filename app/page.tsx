import Header from './components/Header'
import Hero from './components/Hero'
import Brokers from './components/Brokers'

export default function Home() {
	return (
		<>
			<Header />
			<main>
				<Hero />
				<Brokers />
			</main>
		</>
	)
}
