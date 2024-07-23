// incident layout. Should include top navbar that links to form list and bottom navbar to form views
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";

// DON'T USE index.tsx FOR THIS RIGHT NOW. ONLY LINK TO FORM TABS
export default function IncidentLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer>
        <Drawer.Screen
          name="(formViews)/AllForms" // This is the name of the page and must match the url from root
          options={{
            drawerLabel: "All Forms",
            title: "All Forms",
          }}
        />
        {/*etc*/}
      </Drawer>
    </GestureHandlerRootView>
  );
}
