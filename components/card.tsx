import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const Card = ({item, deleteFunc, putFunc}:any) => {
  return (
    <View style={styles.container}>
      <Text>{item.companyName}</Text>
      <TouchableOpacity style={styles.sil} onPress={deleteFunc}>
        <Text>
            Sil
        </Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.sil} onPress={putFunc}>
        <Text>
            EDIT
        </Text>
      </TouchableOpacity>
    </View>
  )
}

export default Card

const styles = StyleSheet.create({
    container: {
        width:'45%',
        height:200,
    },
    img: {
        width:'100%',
        height:'50%'
    },
    sil: {
        borderWidth:1,
        padding:2
    }

})