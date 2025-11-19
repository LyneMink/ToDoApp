import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Smallbutton } from "./Smallbutton";
import Icons from "./icons";
import { Link } from "expo-router";

export const Modal4 = ({ visible, setVisible }) => {
  return (
    <View>
      <View classname="mt-[20px] flex-row justify-between">
        <Icons name={"chevron-left"} size={25} color={"blue"} />
        <View classname="mr-[100px]"></View>
        <Smallbutton onPress={() => setVisible(false)} title={"New Reminder"} />
      </View>
      <Text className="  text-black  text-xl">Details </Text>
      <Link href="/Details" className="  text-blue-600 text-xl">
        Done{" "}
      </Link>
    </View>
  );
};

const styles = StyleSheet.create({});
