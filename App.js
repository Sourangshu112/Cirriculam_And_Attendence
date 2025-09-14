import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginPage from './pages/login';
import HomePage from './pages/Home';
import QrScan from './pages/Qrscan';
import SubjectList from './pages/Subjects';
import SetCalender from './pages/SetCalender';
import FaceCapture from './pages/FaceVerification';



const Stack = createStackNavigator();

export default function App() {
  return (   
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen name="Login" component={LoginPage} />
          <Stack.Screen name="Home" component={HomePage} />
          <Stack.Screen name="Qrscan" component={QrScan} />
          <Stack.Screen name="SubjectList" component={SubjectList} />
          <Stack.Screen name="FaceCapture" component={FaceCapture} />
          <Stack.Screen name="Calender" component={SetCalender} />
        </Stack.Navigator>
    </NavigationContainer>
  );
}




