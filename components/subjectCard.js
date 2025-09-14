import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

function SubjectCard(props) {
  const radius = 20;
  const strokeWidth = 3;
  const circumference = 2 * Math.PI * radius;
  const progress = props.percentage; 
  const strokeDashoffset = circumference - (circumference * progress) / 100;

  return (
    <TouchableOpacity style={styles.container} onPress={props.onpress}>
      <Text style={styles.text}>{props.subjectName}</Text>

      <View style={styles.circleContainer}>
        <Svg height="60" width="60">
          <Circle stroke="#e6e6e6" fill="none" cx="30" cy="30" r={radius} strokeWidth={strokeWidth} />
          <Circle stroke={progress >= 75 ? "green" : "red"} fill="none" cx="30" cy="30" r={radius} strokeWidth={strokeWidth} 
          strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round" transform={`rotate(-90, 30, 30)`} />
        </Svg>

        <Text style={styles.circleText}>{progress}%</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f1f4f9',
    marginBottom: 10,
    padding: 5,
    paddingRight: 20,
    borderRadius: 10,
    width: '95%',
    maxHeight: 60,
    elevation: 5,
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  text: {
    fontSize: 18,
    marginLeft: 20,
    color:"#006effbe",
    fontWeight: 500,
  },
  circleContainer:{ 
    width: 50, 
    height: 50, 
    justifyContent: 'center', 
    alignItems: 'center',
  },
  circleText: {
    position: 'absolute',
    fontSize: 12,
    color: 'black',
  },
});

export default SubjectCard;
