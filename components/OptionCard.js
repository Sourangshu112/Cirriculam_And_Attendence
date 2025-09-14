import {TouchableOpacity,Text,StyleSheet} from 'react-native';
import FontAwesome from "react-native-vector-icons/FontAwesome5";

function OptionCard(props) {
    return(
        <TouchableOpacity style = {styles.container} onPress={props.onPress}>
            <FontAwesome style={styles.icon} size={40} name={props.icon}/>
            <Text style={styles.text}>{props.option}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor:"#f1f4f9",
        marginBottom: 10,
        padding:15,
        borderRadius:10,
        width: "95%",
        minHeight: 75,
        elevation: 5,
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
    },
    text:{
        fontSize:20,
        marginLeft:10,
        color:"#006effbe",
        fontWeight: 500,
    },
    icon:{
        color:"#27528aff",
    }
});

export default OptionCard;