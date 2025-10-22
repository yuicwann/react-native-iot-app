import React from 'react'
import { Text, View, StyleSheet } from 'react-native'

interface CardProps{
    title :string;
    icons :any;
    iconName : string;
    value :string;
    unit  :string;
}
export const Card = ({title,icons : Icons,value,unit,iconName} : CardProps) => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.logoContainer}>
                    <Icons name={iconName} size={24} color="white" />
                </View>
                <Text style={{ color: '#f2f1f4', fontSize: 16, fontWeight: 'normal', lineHeight: 16,width: "100%" }}>{title}</Text>
            </View>
            <View style={styles.bodyCard}>
                <Text style={{ color: '#f2f1f4', fontSize: 55, fontWeight: 'bold', lineHeight: 40 }}>{value}</Text>
                <Text style={{ color: '#f2f1f4', fontSize: 25, fontWeight: 'normal' }}>{unit}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        height: "auto",
        paddingHorizontal: 20,
        width: "100%",
        backgroundColor: '#353245',
        borderRadius: 15,
        borderWidth: 1,
        paddingVertical: 30,
    },
    header: {
        alignItems: 'center',
        gap: 5,
        flexDirection: 'row',
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: "center",
        height: 50,
        width: 50,
        backgroundColor: '#252836',
        borderRadius: 30,
    },
    bodyCard:{
        marginTop:20,
        flexDirection:'row',
        gap:5,
        alignItems:'flex-end',
    }
})

