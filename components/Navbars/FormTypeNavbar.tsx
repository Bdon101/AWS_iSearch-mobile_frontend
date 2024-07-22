import React, { Children } from 'react';
import { StyleSheet, FlatList, Platform, Pressable, View, Text } from 'react-native';
import { Octicons, FontAwesome, Ionicons } from '@expo/vector-icons';
import { router } from "expo-router";

type ButtonProps = {
    description: string;
    buttonFunction: () => void;
    children: React.ReactNode;
}

const CustomButton = ({description, buttonFunction, children}: ButtonProps) => {
    return (
        <Pressable style={styles.button} onPress={buttonFunction}>
            {children}
            <Text style={styles.textStyle}>{ description}</Text>
        </Pressable>
    )
}

export default function FormTypeNavBar({}){
    const AllSubmittedFormsBttn = () => {
        router.replace("/incidents/[incidentId]/(tabs)/allSubmittedForms");
    }
    const UserSubmittedFormsBttn = () => {
        router.replace("/incidents/[incidentId]/(tabs)/mySavedForms");
    }
    const MySavedForms = () => {
        router.replace("/incidents/[incidentId]/(tabs)/mySubmittedForms");
    }

    
    return (
        <View style={styles.buttonContainer}>
            <CustomButton 
                description='All Submitted Forms'
                buttonFunction={AllSubmittedFormsBttn}>
                    <FontAwesome name="paper-plane" size={24} color="black" />
            </CustomButton>
            <View style={styles.divider}/>
            <CustomButton
                description='My Submitted Forms'
                buttonFunction={UserSubmittedFormsBttn}>
                <Octicons name="person" size={24} color="black" />
            </CustomButton>
            <View style={styles.divider}/>
            <CustomButton
                description='My Saved Forms'
                buttonFunction={MySavedForms}>
                <Ionicons name="save" size={24} color="black" />
            </CustomButton>
        </View>
    );
}

const styles = StyleSheet.create({
    buttonContainer: {    
        height: "9.2%",
        width: 'auto',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        backgroundColor: '#B3B2B2',
    },
    button: {
        justifyContent: 'center',
        alignItems: 'center',
        width: '33.3%',
    },
    divider: {
        width: '.5%',
        height: '70%',
        marginTop:'15%',
        marginBottom: '15%',
        backgroundColor: '#000'
    },
    textStyle: {
        textAlign: 'center',
        paddingLeft: '5%',
        paddingRight: '5%',
    },

});