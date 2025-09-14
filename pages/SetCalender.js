import ShowCalendar from "../components/Calendar";
import { View,Text,StyleSheet } from "react-native";

function SetCalender({route, navigation}){

    const { subjectId, subjectName } = route.params;
    const fetchDates = () => {
        //This function will be used to fetch the dates from the database... for now it rerturn const dates
        //using the subject name/id
        return  {
                present: ["2025-09-01","2025-09-02","2025-09-03","2025-09-05","2025-09-08","2025-09-09","2025-09-10","2025-09-11"],
                absent: ["2025-09-04","2025-09-12"]
        };
    };

    const dates = fetchDates();
    return(
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headertText}>{subjectName}</Text>
            </View>
            <ShowCalendar markedDates={dates}/>

            <View style={styles.legendBox}>
                    <View style={styles.legendRow}>
                      <View style={[styles.dot, { backgroundColor: "green" }]} />
                      <Text style={styles.legendText}>Present : {dates.present.length}</Text>
                    </View>
                    <View style={styles.legendRow}>
                      <View style={[styles.dot, { backgroundColor: "red" }]} />
                      <Text style={styles.legendText}>Absent : {dates.absent.length}</Text>
                    </View>
                    <Text style={styles.percentage}>PERCENTAGE : {Math.round((dates.present.length/(dates.present.length+dates.absent.length))*100)} %</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
    marginLeft: 10,
  },
  headertText:{
    fontSize: 25,
    fontWeight: "bold",
  },
  legendBox: {
    marginTop: 16,
    padding: 20,
    borderRadius: 8,
    backgroundColor: "#f5f8ff",
  },
  legendRow: { 
    flexDirection: "row", 
    alignItems: "center", 
    marginBottom: 4 
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: { 
    fontSize: 18, 
  },
  percentage: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: "bold",
    color: "blue",
  },
});


export default SetCalender;