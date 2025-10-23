import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteProduct, getProducts, postProduct } from "@/redux/reducers/productsSlice";
import Card from "@/components/card";

const index = () => {

  const [name, setName] = useState('')


  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getProducts());
  }, []);

  const data:any = useSelector(state => state.products.products)
  const loading:any = useSelector(state => state.products.loading)
  const error:any = useSelector(state => state.products.error)

  const sendData = () => {
    dispatch(postProduct({companyName: name}))
  }

  const deleteData = (id:any) => {
    dispatch(deleteProduct(id))
  }

  



  if (loading) {
    return (
      <View style={styles.center}>
        <Text>LOADINGGGGGGGG.......</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>``
        <Text>DIQQƏT XƏTA VAR!!!!!!!!!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput style={styles.inp} placeholder="bura ad yaz..." onChangeText={setName} value={name}/>
      <TouchableOpacity onPress={sendData} style={styles.btn}>
        <Text>
          Gonder
        </Text>
      </TouchableOpacity>
      <FlatList data={data} renderItem={({ item, index }) => (
        <Card item={item} deleteFunc={() => deleteData(item.id)}/>
      )}/>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop:123
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  inp: {
    width:200,
    borderWidth:1,
    padding:10
  },
  btn: {
    borderWidth:1,
    width:100,
    padding:10,
    backgroundColor:'orange',
    alignItems:'center',
    justifyContent:'center',
    marginTop:10
  }
});
