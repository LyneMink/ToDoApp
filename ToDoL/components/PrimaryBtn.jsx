import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icons from '../components/icons'


export const PrimaryBtn = ({text, color }) => {
  return (
    <View>
      <View className=" flex-row ">
          <View className="justify-between flex-row w-[190px] ">
          <View 
            className={`  ml-[20px]  mt-[10px] rounded-3xl h-[40px] w-[40px] justify-center items-center`}
            style={{backgroundColor:color}}
            >
            <Icons
              name={"list"}
              size={20}
              color={"white"}/>
          </View>
          <Text className="text-base  mt-[15px] ml-[25px] text-[17px]">{text}</Text>
          </View>
          <View className="bg-gray-400 ml-[150px]  mt-[20px]  rounded-3xl h-[20px] w-[20px] justify-center items-center">
            <Icons
              name={"chevron-right"}
              size={10}
              color={"white"}/>
          </View>
        </View>
        <View className="bg-gray-400  ml-[80px] mt-[10px] h-[1px] w-[290px] justify-end items-end">
          </View>
    </View>
  )
}

export default PrimaryBtn

const styles = StyleSheet.create({})