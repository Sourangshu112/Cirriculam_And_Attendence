import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import TextBox from '../components/TextBox';
import {useState , useEffect} from 'react';

function LoginPage({navigation}) {

    const [userId,setUserId] = useState("");
    const [password,setPassword] = useState("");

    const handlePress = () => {
        alert(`user ${userId} and password ${password}`);
        //backend functionality to verify userid and password and if its return true then 
        navigation.navigate('Home');
    }

    return(
        <View style={styles.container}>
            <Text style={styles.heading}>Smart Attendance and Curriculum</Text>
            <View style={styles.containerLogin}>
                <TextBox type="text" placeholder="student id" value={userId} change={setUserId} heading="student id" />
                <TextBox type="password" placeholder="Password" value={password} change={setPassword} heading="password" />
                <TouchableOpacity style={styles.inputButton} onPress={handlePress}><Text>LOGIN</Text></TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
    containerLogin:{
        width:"90%",
        padding: 10,
        backgroundColor:"white",
        alignItems:"center",
        justifyContent:"center",
    },
    inputButton:{
        backgroundColor:"hsla(202, 90%, 65%, 0.8)",
        paddingTop: 20,
        paddingBottom: 20,
        paddingLeft:30,
        paddingRight:30,
        borderRadius: 10,
    },
    heading:{
        position:"absolute",
        top: 30,
        left: 20,
        fontSize: 30,
        fontWeight: 800
    }
})
export default LoginPage