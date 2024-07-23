// incident layout. Should include top navbar that links to form list and bottom navbar to form views
import { Slot } from 'expo-router'
import TopNavBar from "@/components/Navbars/TopNavbar";

// DON'T USE index.tsx FOR THIS RIGHT NOW. ONLY LINK TO FORM TABS
export default function IncidentLayout() {
	return (
		<>
			<TopNavBar />
			<Slot />
		</>
	)
}