import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from "react-native";
import FontAwesome from "react-native-vector-icons/FontAwesome";

function TextBox(props) {
  const [secure, setSecure] = useState(props.type === "password"); // only secure if password

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{props.heading}</Text>
      <View style={styles.inputWrapper}>
        <TextInput
          placeholder={props.placeholder}
          placeholderTextColor={"#888"}
          style={styles.inputbox}
          value={props.value}
          secureTextEntry={secure}
          onChangeText={props.change}
        />
        {props.type === "password" && (
          <TouchableOpacity onPress={() => setSecure(!secure)}>
            <FontAwesome
              name={secure ? "eye-slash" : "eye"}
              size={20}
              style={styles.icon}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 8,
    color: "#333",
    marginLeft: 5,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#aaa",
    borderRadius: 10,
    backgroundColor: "#f9f9f9",
    paddingHorizontal: 10,
  },
  inputbox: {
    flex: 1,
    fontSize: 16,
    height: 50,
    paddingHorizontal: 10,
    color: "black"
  },
  icon: {
    paddingHorizontal: 5,
  },
});

export default TextBox;
