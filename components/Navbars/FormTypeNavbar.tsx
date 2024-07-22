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
        //switch route
    }
    const UserSubmittedFormsBttn = () => {
        //switch route
    }
    const MySavedForms = () => {
        //switch route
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
        width: 'auto',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    button: {
        width: '33.3%'
    },
    divider: {
        width: '.5%',
        height: '50%',
        marginTop:'25%',
        marginBottom: '25%'
    },
    textStyle: {
        textAlign: 'center',
    },

});