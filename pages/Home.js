import { View,Text,StyleSheet } from "react-native";
import OptionCard from "../components/OptionCard";


function HomePage({navigation}) {
    
    return (
        <View style={styles.container}>
            <OptionCard option="Scan QR for Attendance" icon="qrcode" onPress={() => navigation.navigate("Qrscan")} />
            <OptionCard option="Check Attendance" icon="calendar-check" onPress={()=> {navigation.navigate("SubjectList")}} />
            <OptionCard option="See Recommendation" icon="book-open" onPress={() => {}} />
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        padding: 10,
        alignItems:"center",
        backgroundColor:"white",
        flex: 1,
    }
})

export default HomePage;