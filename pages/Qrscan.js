import React, { useState, useEffect } from "react";
import { Text, View, StyleSheet, Button, TouchableOpacity } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

function QRScan({navigation}) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [scannedData, setScannedData] = useState("");

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  if (!permission) {
    return <Text>Requesting camera permission...</Text>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: "center" }}>No access to camera. Grant permission in the app settings</Text>
        <Button title="Allow Camera" onPress={requestPermission} />
      </View>
    );
  }

  const handleBarCodeScanned = ({ data }) => {
    if (!scanned) {
      setScanned(true);
      setScannedData(data);
      navigation.navigate("FaceCapture");
    }
  };

  return (
    <View style={styles.container}>
      {/* The main camera view that fills the entire screen */}
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
      />

      {/* This container holds the four "dimmed" views and the transparent box */}
      <View style={styles.overlayContainer}>
        {/* Top dimmed section */}
        <View style={styles.topOverlay} />

        {/* The middle section containing the side overlays and the clear scanner box */}
        <View style={styles.middleSection}>
          <View style={styles.sideOverlay} />
          <View style={styles.scannerBox} />
          <View style={styles.sideOverlay} />
        </View>

        {/* Bottom dimmed section */}
        <View style={styles.bottomOverlay} />
      </View>

      {scanned && (
        <View style={styles.messageContainer}>
          <Text style={styles.messageText}>Scanned Data:</Text>
          <Text style={styles.messageText}>{scannedData}</Text>
          <TouchableOpacity style={{backgroundColor : "blue", padding:10}} onPress={()=>{navigation.navigate("FaceCapture");}}><Text>Click here</Text></TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const overlayColor = "rgba(0,0,0,0.6)";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  topOverlay: {
    flex: 1, // Takes up the remaining space on top
    backgroundColor: overlayColor,
  },
  middleSection: {
    flexDirection: "row",
    height: 250, // This height should match the scanner box height
  },
  sideOverlay: {
    flex: 1, // Takes up the remaining space on the sides
    backgroundColor: overlayColor,
  },
  scannerBox: {
    width: 250,
    height: 250,
    borderColor: "#fff",
    borderWidth: 5,
    backgroundColor: "transparent", // This is the hole where the camera view shows through
    borderRadius: 20,
  },
  bottomOverlay: {
    flex: 1, // Takes up the remaining space at the bottom
    backgroundColor: overlayColor,
  },
  messageContainer: {
    position: "absolute",
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  messageText: {
    color: "white",
    fontSize: 18,
    marginBottom: 10,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 10,
    borderRadius: 10,
  },
});

export default QRScan;