import {
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import Smallbutton from "./Smallbutton";
import { Link } from "expo-router";
import Icons from "../components/icons";

export const Modal1 = ({
  remindervisible,
  setRemindervisible,
  setVisiblely,
  setVisible,
}) => {
  return (
    <View className="bg-gray-200 w-full h-full">
      <View className="flex-row justify-between w-[385px]">
        <Smallbutton
          onPress={() => setRemindervisible(false)}
          title={"cancel"}
        />
        <Text className="text-black  text-2xl"> New Reminder</Text>
        <Link href={"/index"} className="underline text-xl  text-blue-700">
          Add{" "}
        </Link>
      </View>
      <View className="bg-white mt-[50px] ml-[20px] h-[200px] w-[380px]  rounded-xl">
        <TextInput placeholder="Title" className="p-2"></TextInput>
        <View className="h-[1px] w-[379px] bg-gray-400   mt-[30px]  "></View>
        <TextInput placeholder="Notes" className="p-2"></TextInput>
      </View>

      <View className="mt-[15px] p-4 ml-[20px] w-[380px] h-[50px] justify-between bg-white flex-row rounded-xl ">
        <TouchableOpacity 
          onPress={() => {setVisible(true)}}
          className="ml-[15px]"
          activeOpacity={0.8}>
        <Text className="text-[16px] text-black">Details</Text>
        </TouchableOpacity>
        <Icons name={"chevron-right"} size={15} color={"gray"} />
      </View>

      <View className="mt-[15px] p-4 ml-[20px] w-[380px] h-[50px] justify-between bg-white flex-row rounded-xl ">
        <TouchableOpacity
          onPress={() => {setVisiblely(true);}}
          className=" ml-[15px] "
          activeOpacity={0.8}
        >
          <Text className="text-[16px] text-black  ">List</Text>
        </TouchableOpacity>
        <Icons name={"chevron-right"} size={15} color={"gray"} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({});
