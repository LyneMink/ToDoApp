import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { FontAwesome } from '@expo/vector-icons'

const icons = ({name, size, color}) => {
  return (
    <FontAwesome
        name={name}
        size={size}
        color={color}/>
  );
};

// export const smallicons = ({names, size, color}) => {
//   return (
//     <FontAwesome
//         className="bg-blue-600 ml-[20px]  rounded-3xl h-[40px] w-[40px] justify-center items-center"
//         names={names}
//         size={size}
//         color={color}/>
//   );
    
// }

export default icons

const styles = StyleSheet.create({})