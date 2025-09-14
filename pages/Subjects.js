import { View,Text,StyleSheet } from "react-native";
import SubjectCard from "../components/subjectCard";


function SubjectList({navigation}){

    const fetchDetails = () => {
        //This function will fetch the subject ddatils from the Backend/Database
        // {
        //     subjectid: {
        //          name:physics,
        //          totalclass:10,
        //          present:5
        //     }
        // }
        return {
            "1":{
                name:"Physics",
                totalClass: 10,
                present: 5,
            },
            "2":{
                name:"Chemistry",
                totalClass: 20,
                present: 15,
            },
            "3":{
                name:"Maths",
                totalClass: 15,
                present: 12,
            },
            "4":{
                name:"Basic electrical",
                totalClass: 10,
                present: 8,
            },
            "5":{
                name:"PPS",
                totalClass: 15,
                present: 13,
            },
        }
    }

    const SubjectDetails = fetchDetails();

    return(
        <View style={styles.container}>
           {Object.entries(SubjectDetails).map(([id, subject]) => {
        const percentage = Math.round(
          (subject.present / subject.totalClass) * 100
        );

        return (
          <SubjectCard
            key={id} // 👈 React needs unique keys
            subjectName={subject.name}
            percentage={percentage}
            onpress={()=>{
                navigation.navigate("Calender", { subjectId: id, subjectName: subject.name })
            }}
          />
        );
      })}
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        padding: 10,
        alignItems:"center",
        backgroundColor: "#fff",
        flex:1,
    }
})

export default SubjectList;