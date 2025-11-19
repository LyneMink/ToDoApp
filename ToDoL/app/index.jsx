import {
  View,
  Text,
  TextInput,
  ScrollView,
  Alert,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import React from "react";
import { SearchBar } from "../components/SearchBar";
import { StatusBar } from "expo-status-bar";
import { Button, Btn } from "../components/Button";
import { Link } from "expo-router";
import Icons from "../components/icons";
import { FontAwesome } from "@expo/vector-icons";
import { PrimaryBtn } from "../components/PrimaryBtn";
import { Smallbutton } from "../components/Smallbutton";
import { Modal } from "react-native";
import { useState } from "react";
import { Modal1 } from "../components/Modal1";
import { Modal3 } from "../components/Modal3";
import { Modal4 } from "../components/Modal4";

const index = () => {
  const handlePress = () => {};
  const [remindervisible, setRemindervisible] = useState(false);
  const show = () => setRemindervisible(true);
  const hide = () => setRemindervisible(false);

  const [visiblely, setVisiblely] = useState(false);
  const showl = () => setVisiblely(true);
  const hidel = () => setVisiblely(false);

  const [listvisible, setListvisible] = useState(false);
  const showlist = () => setListvisible(true);
  const hidelist = () => setListvisible(false);

  const [visible, setVisible] = useState(false);
  const showL = () => setVisible(true);
  const hideL = () => setVisible(false);
  return (
    <SafeAreaView className="bg-gray-200  h-full w-full ">
      <View>
        <SearchBar />
      </View>

      <ScrollView>
        <View className="  h-[200px] w-full  flex-wrap mt-[5px] ">
          <Button
            onPress={handlePress}
            title={"today"}
            textStyles={""}
            name={"car"}
            size={20}
            color={"orange"}
          />

          <Button
            onPress={handlePress}
            title={"today"}
            textStyles={""}
            name={"heart"}
            size={20}
            color={"red"}
          />

          <Button
            onPress={handlePress}
            title={"today"}
            textStyles={""}
            name={"map"}
            size={20}
            color={"green"}
          />

          <Button
            onPress={handlePress}
            title={"today"}
            textStyles={""}
            name={"bed"}
            size={20}
            color={"purple"}
          />
        </View>
        <View className=" mt-[10px] ml-[10px]">
          <Text
            className="  text-xl text-purple-700   font-bold font-sans"
            style={styles.my}
          >
            MY LISTS{" "}
          </Text>
        </View>
        <View className="bg-white mt-[10px] h-[306px] w-[370px] ml-[18px] rounded-xl  ">
          <PrimaryBtn text={"Reminders"} color={"#1412F7"} />

          <PrimaryBtn text={"To Day"} color={"orange"} />

          <PrimaryBtn text={"livres"} color={"#735E16"} />

          <PrimaryBtn text={"Entre autre "} color={"#39F712"} />

          <PrimaryBtn text={"viens de Remin"} color={"#F7C412"} />
        </View>
      </ScrollView>
      <View className=" mb-[50px]  flex-row">
        <View className="bg-blue-600 ml-[20px]  mt-[px] rounded-3xl h-[30px] w-[30px] justify-center items-center">
          <Icons name={"plus"} size={20} color={"white"} />
        </View>

        <View className="justify-between w-[350px] flex-row">
          <SafeAreaView>
            <Smallbutton onPress={show} title={"New Reminder"} />
            {/* <Modal  
            visible={remindervisible}
            animationType="slide"
            presentationStyle="pageSheet"
            className="bg-gray-200 w-full h-full"
          >
            <SafeAreaView className="bg-gray-200 w-full h-full">
              <View className="flex-row justify-between w-[385px]">
                <Smallbutton onPress={hide} title={"cancel"} />
                <Text className="text-black  text-2xl"> New Reminder</Text>
                <Link href={"/index"}  className="underline text-xl  text-blue-700">Add </Link>
              </View>
              <View className="bg-white mt-[50px] ml-[20px] h-[200px] w-[380px]  rounded-xl">
                <TextInput placeholder="Title" className="p-2"></TextInput>
                <View className="h-[1px] w-[379px] bg-gray-400   mt-[30px]  "></View>
                <TextInput placeholder="Notes" className="p-2"></TextInput>
              </View>
              <View className="mt-[15px] p-4 ml-[20px] w-[380px] h-[50px] justify-between bg-white flex-row rounded-xl ">
                <Text className="text-center">Details</Text>
                <Icons name={"chevron-right"} size={15} color={"gray"} />
              </View>

              <View  onPress={showL} className="mt-[15px] p-4 ml-[20px] w-[380px] h-[50px] justify-between bg-white flex-row rounded-xl ">
                <Text className="text-center"  >List</Text>

                
                
              </View>
            </SafeAreaView>
          </Modal> */}
            <Modal
              visible={remindervisible}
              animationType="slide"
              presentationStyle="pageSheet"
              className="bg-gray-200 w-full h-full"
            >
              <Modal1
                remindervisible={remindervisible}
                setRemindervisible={setRemindervisible}
                setVisiblely={setVisiblely}
                setVisible={setVisible}
              />

              <Modal
                visible={visiblely}
                animationType="slide"
                presentationStyle="pageSheet"
                className="bg-gray-200 w-full h-full"
              >
                <Modal3
                  visiblely={visiblely}  setVisiblely={setVisiblely}      title={"today"}/>
              </Modal>
              <Modal 
                  visible={visible}
                  animationType="slide"
                  presentationStyle="pageSheet"
                  className="bg-gray-200 w-full h-full">
                <Modal4 visible={visible} setVisible={setVisible} /> 
                </Modal>

            </Modal>
          </SafeAreaView>

          <View>
            <SafeAreaView>
              <Smallbutton onPress={showlist} title={"Add List"} />
              <Modal
                visible={listvisible}
                animationType="slide"
                presentationStyle="pageSheet"
                className="bg-gray-400"
              >
                <SafeAreaView className="bg-gray-200 w-full h-full">
                  <View className="flex-row justify-between w-[385px]">
                    <Smallbutton onPress={hidelist} title={"cancel"} />
                    <Text className="text-black  text-2xl">New List</Text>
                    <Link
                      href={"/index"}
                      className="underline text-xl  text-blue-700"
                    >
                      Done
                    </Link>
                  </View>
                  <View className="bg-white mt-[30px] ml-[20px] h-[200px] w-[380px]  rounded-xl">
                    <View className="bg-blue-600 ml-[150px] mt-[20px]  rounded-full h-[80px] w-[80px] justify-center items-center ">
                      <Icons name={"list"} size={50} color={"white"} />
                    </View>
                    <TextInput
                      placeholder="list Name"
                      // placeholderText={"text-center"}
                      className="ml-[20px] mt-[15px] p-4 w-[330px] h-[50px] rounded-xl bg-gray-400 justify-center items-center"
                    ></TextInput>
                  </View>
                  <View className="mt-[15px] p-2 ml-[20px] w-[380px] h-[70px] justify-between bg-white flex-row rounded-xl ">
                    <View className="bg-blue-700 rounded-3xl h-[47px] w-[47px] justify-center"></View>
                    <View className="bg-red-500 rounded-3xl h-[47px] w-[47px] justify-center"></View>
                    <View className="bg-green-500 rounded-3xl h-[47px] w-[47px] justify-center"></View>
                    <View className="bg-yellow-700 rounded-3xl h-[47px] w-[47px] justify-center"></View>
                    <View className="bg-purple-600 rounded-3xl h-[47px] w-[47px] justify-center"></View>
                    <View className="bg-yellow-500 rounded-3xl h-[47px] w-[47px] justify-center"></View>
                  </View>
                </SafeAreaView>
              </Modal>
            </SafeAreaView>
          </View>
        </View>
      </View>

      <StatusBar style="light" backgroundColor="#161622" />
    </SafeAreaView>
  );
};

export default index;

const styles = StyleSheet.create({
  my: {
    fontFamily: "",
    fontSize: 27,
  },
});
