// import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

const Starting = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name='welcome' />
      <Stack.Screen name='language-selection' />
      <Stack.Screen name='farm-setup' />
    </Stack>
  )
}

export default Starting