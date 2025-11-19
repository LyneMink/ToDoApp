import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React from "react";
import { Link } from "expo-router";
import Icons from "../components/icons";

export const Button = ({ onPress, title, textStyles, name, size, color }) => {
  return (
    <TouchableOpacity
      className="bg-white mt-[10px] h-[85px] w-[180px] ml-[15px] rounded-xl  p-2  flex-col justify-between items-start  "
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Icons
        name={name}
        size={size}
        color={color}
        // style={styles.icon}
        // style={{marginLeft:10}}
      />
      <Text style={styles.text}>{title}</Text>
      <Link href="/done"></Link>
    </TouchableOpacity>
  );
};



export default Button;

const styles = StyleSheet.create({
  text: {
    fontSize: 23,
    fontWeight: 40,
    color: "gray",
    paddingTop: 30,
    paddingLeft: 10,
  },

  icon: {
    marginLeft: 100,
  },
});
