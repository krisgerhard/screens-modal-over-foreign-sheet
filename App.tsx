import React, { useState } from 'react';
import { Button, Modal, StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function Home() {
  const [sheetVisible, setSheetVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [shownCount, setShownCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text>
        Modal visible: {modalVisible ? 'yes' : 'no'}, onShow: {shownCount}
      </Text>
      <Button title="Open sheet" onPress={() => setSheetVisible(true)} />
      <Button title="Open modal" onPress={() => setModalVisible(true)} />
      <Button
        title="Open sheet and modal together"
        onPress={() => {
          setSheetVisible(true);
          setModalVisible(true);
        }}
      />
      <Modal
        visible={sheetVisible}
        presentationStyle="pageSheet"
        animationType="slide"
        onRequestClose={() => setSheetVisible(false)}>
        <View style={styles.container}>
          <Text>Sheet</Text>
          <Button title="Open modal" onPress={() => setModalVisible(true)} />
          <Button title="Close sheet" onPress={() => setSheetVisible(false)} />
        </View>
      </Modal>
      <Modal
        visible={modalVisible}
        animationType="slide"
        onShow={() => setShownCount(count => count + 1)}
        onRequestClose={() => setModalVisible(false)}>
        <View style={[styles.container, styles.modal]}>
          <Text>Modal</Text>
          <Button title="Close modal" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    backgroundColor: 'white',
  },
  modal: { backgroundColor: '#e1f3fa' },
});
