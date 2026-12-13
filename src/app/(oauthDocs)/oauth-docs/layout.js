import Navbar from "@/components/navigation/navbar";

export default function RootLayout({ children }) {
	return (
		<>
			<Navbar />
			<div className="pt-28">{children}</div>
		</>
	);
}
