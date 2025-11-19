import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Smallbutton } from "./Smallbutton";
import Icons from "./icons";

export const Modal3 = ({ visiblely, setVisiblely, title }) => {
  const handlePress = () => {};
  return (
    <View className="bg-gray-200 w-full h-full">
      <View className=" mt-[20px] flex-row  justify-between w-[300px]">
        <Icons name={"chevron-left"} size={25} color={"blue"} />
        <View className="mr-[110px]">
          <Smallbutton
            onPress={() => setVisiblely(false)}
            title={"New Reminder"}
          />
        </View>
        <Text className="  text-black  text-xl">List </Text>
      </View>
      <Text className=" ml-[30px] mt-[30px] text-black  text-[20px]">
        Remind will be create in "Riminders"
      </Text>
      <Text className=" ml-[30px] mt-[20px] text-black  text-[22px]">
        Local
      </Text>
      <View>
      <View className="flex-row">
          <View className="flex-row bg-red-600 w-[40] h-[40px] mt-[20px] justify-end  items-center ml-[20px]   rounded-full">
            <Icons name={"list"} color={"white"} size={20} />
          </View>
          <Smallbutton onPress={handlePress} title={title} />
        </View>
        <View className=" ml-[50px]  w-[365px] bg-gray-400 h-[1px]"></View>

        <View className="flex-row">
          <View className="flex-row bg-green-600 w-[40] h-[40px] mt-[20px] justify-end  items-center ml-[20px]   rounded-full">
            <Icons name={"list"} color={"white"} size={20} />
          </View>
          <Smallbutton onPress={handlePress} title={title} />
        </View>
        <View className=" ml-[50px]  w-[365px] bg-gray-400 h-[1px]"></View>

        <View className="flex-row">
          <View className="flex-row bg-purple-600 w-[40] h-[40px] mt-[20px] justify-end  items-center ml-[20px]   rounded-full">
            <Icons name={"list"} color={"white"} size={20} />
          </View>
          <Smallbutton onPress={handlePress} title={title} />
        </View>
        <View className=" ml-[50px]  w-[365px] bg-gray-400 h-[1px]"></View>

        <View className="flex-row">
          <View className="flex-row bg-pink-600 w-[40] h-[40px] mt-[20px] justify-end  items-center ml-[20px]   rounded-full">
            <Icons name={"list"} color={"white"} size={20} />
          </View>
          <Smallbutton onPress={handlePress} title={title} />
        </View>
        <View className=" ml-[50px]  w-[365px] bg-gray-400 h-[1px]"></View>

        <View className="flex-row">
          <View className="flex-row bg-yellow-600 w-[40] h-[40px] mt-[20px] justify-end  items-center ml-[20px]   rounded-full">
            <Icons name={"list"} color={"white"} size={20} />
          </View>
          <Smallbutton onPress={handlePress} title={title} />
        </View>
        <View className=" ml-[50px]  w-[365px] bg-gray-400 h-[1px]"></View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({});
