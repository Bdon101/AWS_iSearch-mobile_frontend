import {View, Text, Button, SafeAreaView, StyleProp, TextStyle} from 'react-native';

import SignIn from "../../app/sign-in";
import Index from "../../app/(app)/incidents/index"

import { DrawerNavigationState, ParamListBase, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator, 
			DrawerContent, 
			DrawerContentScrollView, 
			DrawerToggleButton,
			DrawerItem,
			DrawerItemList } from '@react-navigation/drawer';
import { PropsWithoutRef } from 'react';
import { DrawerDescriptorMap, DrawerNavigationHelpers } from '@react-navigation/drawer/lib/typescript/src/types';
import { TouchableOpacity } from 'react-native-gesture-handler';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// mimicing signin for testing
function TestSignIn() {
	const navigation = useNavigation();
	
	return (
	  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
		<Text style={{color: 'blue'}} 
			onPress={() => {
				navigation.navigate("Incidents" as never) //after auth -> incidents
			}}>
			sign in
		</Text>
	  </View>
	);
}

// mimicing incident page for testing
function TestIncidents() {
	const navigation = useNavigation();

	return (
		<View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
			<Text style={{fontWeight: 'bold', fontSize: 20}}>Incidents:</Text>
			<Text style={{justifyContent: 'center'}}
				onPress={() => navigation.navigate("Dashboard" as never)}>
				Incident 1
			</Text>
			<Text onPress={() => navigation.navigate("Dashboard" as never)}>
				Incident 2
			</Text>
			<Text onPress={() => navigation.navigate("Root" as never)}>
				{'<— Back'}
			</Text>
		</View>
	)
}

// test dashboard page
function TestDashboard() {
	const navigation = useNavigation();

	return (
		<View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
			<Text onPress={() => navigation.navigate("Root" as never)}>
				back to home</Text>
		</View>
	)
}

type CustomeDrawerContentProps = {
	navigation: DrawerNavigationHelpers;
  };

function CustomDrawerContent(props: CustomeDrawerContentProps) {
	return (
		<View style={{flex: 1, backgroundColor: styles.CPGreen}}>
			<DrawerContentScrollView >
				<Text 
					style={styles.drawerName as TextStyle}
					onPress={() => props.navigation.toggleDrawer()}>
					[Incident Name]
				</Text>
				<DrawerItem 
					label={'All Forms'} 
					labelStyle={{color: 'white'}}
					onPress={() => props.navigation.navigate("Incidents" as never)} 
				/>
				<DrawerItem 
					label={'Check-in and Briefing'} 
					labelStyle={{color: 'white'}}
					onPress={() => null} 
				/>
				<DrawerItem 
					label={'Assignment'} 
					labelStyle={{color: 'white'}}
					onPress={() => null} 
				/>
				
			</DrawerContentScrollView>
			<DrawerItem 
				label={'sign out'}
				labelStyle={{color: 'white'}} 
				onPress={() => console.log("signing out...")}
				style={{paddingTop: 20}}
			/>
		</View>
	)
}

const TopNavBar = () => {
	const navigation = useNavigation();

	return (
		<Drawer.Navigator
			screenOptions={{
				headerStyle: {backgroundColor: styles.CPGreen},
				headerTitleStyle: {display: 'none'},
				drawerPosition: 'right',
				drawerContentStyle: {backgroundColor: styles.CPGreen},
				drawerLabelStyle: {color: 'white'},
				drawerActiveBackgroundColor: styles.CPGreen,

				// the left button of the header always redirects to the incidents home page
				headerLeft: () => (
					<Button 
						title='IntelliSAR' color='white' 
						onPress={() => (
							navigation.navigate("Incidents" as never))}/>
				),
				headerRight: () => <DrawerToggleButton tintColor='white'/>,
			}}
			drawerContent={ (props) => <CustomDrawerContent {...props} /> }
		>
			<Stack.Screen 
				name="Root"
				component={TestSignIn}
				options={{
					headerRight: () => <Text></Text>,
				}}
			/>
			<Stack.Screen
				name="Incidents"
				component={TestIncidents}
				options={{
					headerRight: () => <Text></Text>,
				}}
			/>
			<Stack.Screen
				name="Dashboard"
				component={TestDashboard}
				options={{
					// drawerItemStyle: {display: 'none'}
				}}
			/>
		</Drawer.Navigator>
	)
}

const styles = {
	CPGreen: '#00563A',
	drawerName: {
		color: 'white',
		fontSize: 20,
		fontWeight: 'bold',
		alignSelf: 'center',
		padding: 20
	}
}

export default TopNavBar;
