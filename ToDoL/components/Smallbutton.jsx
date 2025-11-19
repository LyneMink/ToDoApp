import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React from "react";

export const Smallbutton = ({onPress, title}) => {
  return (
    <TouchableOpacity
      className=" ml-[15px] "
      onPress={onPress}
      activeOpacity={0.8}
    >
        <Text className="text-xl text-blue-600 underline">{title}</Text>
    </TouchableOpacity>
  );
};

export default Smallbutton;

const styles = StyleSheet.create({});
