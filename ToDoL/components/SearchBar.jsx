import { StyleSheet, Text, View, TextInput } from "react-native";
import React from "react";
import Icons from "../components/icons";
import { Link } from "expo-router";

export const SearchBar = () => {
  return (
    <>
      <Text
        className="mt-[80px] ml-[330px] text-[18px] text-blue-600 text"
          style={styles.text}>
        <Link href="/done">Edit</Link>
        </Text>
      <View className=" h-[50px] w-full pl-[30px]   flex-row  items-center ">
        <Icons 
          name={"search"}   
          size={20}
          color={"gray"}
          className="z-10 ml-[10px]"  />
        <TextInput
          placeholder="      Search..."
          className=" bg-gray-100 mt-[9px]  h-[45px] w-[330px] rounded-xl  "
        >
      
        </TextInput>
      </View>
    </>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  icons: {
    marginRight: 10,
    position: 'absolute',
    left: 100,
    top:10,
  },

  text: {
    textDecorationLine: 'underline'
  }
});
