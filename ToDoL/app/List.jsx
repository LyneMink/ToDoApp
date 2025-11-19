import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Icons } from "../components/icons"
import { Link } from "expo-router"

const List = () => {
  return (
    <View>
      <Icons
        name={"chevron-left"}
        size={15}
        color={"blue"}/>
        <Link className=""> Lists </Link>
      <Text>hellox</Text>
    </View>
  )
}

export default List

const styles = StyleSheet.create({})