import React, { useRef, useState, useEffect } from "react";
import { View, StyleSheet, Text, ActivityIndicator, TouchableOpacity, Alert } from "react-native";
import { Camera, useCameraDevice } from "react-native-vision-camera";
import FontAwesome from "react-native-vector-icons/FontAwesome5";

export default function FaceCapture() {
  const [hasPermission, setHasPermission] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const cameraRef = useRef(null);
  const device = useCameraDevice("front");

  // 1. Request camera permission
  useEffect(() => {
    (async () => {
      let status = Camera.getCameraPermissionStatus();
      if (status === 'not-determined') {
        status = await Camera.requestCameraPermission();
      }
      setHasPermission(status === 'granted');
    })();
  }, []);

  // 2. Function to take a picture and upload it
  const captureAndUploadPhoto = async () => {
    if (isUploading) return; // Prevent multiple uploads
    if (cameraRef.current) {
      
      try {
        const photo = await cameraRef.current.takePhoto({
          qualityPrioritization: 'speed',
          flash: 'off',
          enableShutterSound: false
        });
        
        console.log("Photo captured:", photo.path);

        // --- API Upload Logic ---
        const apiUrl = "https://your-backend-api.com/upload"; // <-- IMPORTANT: Replace with your actual API endpoint
        const imageUri = `file://${photo.path}`;

        // Create the form data object
        const formData = new FormData();
        formData.append('image', {
          uri: imageUri,
          name: `photo-${Date.now()}.jpg`,
          type: 'image/jpeg',
        });

        console.log("Uploading to API...");
        setIsUploading(true);
        // Make the API call
        const response = await fetch(apiUrl, {
          method: 'POST',
          body: formData,
          headers: {
            'Content-Type': 'multipart/form-data',
            // 'Authorization': 'Bearer YOUR_AUTH_TOKEN', // Uncomment if your API needs an auth token
          },
        });

        if (!response.ok) {
          throw new Error(`Upload failed with status: ${response.status}`);
        }

        const responseData = await response.json();
        console.log("Upload successful:", responseData);
        Alert.alert("Success", "Image uploaded successfully!");
        // You can navigate to another screen or show a success message here

      } catch (e) {
        console.error("Failed to capture or upload photo:", e);
        Alert.alert("Error", "Failed to upload image. Please try again.");
      } finally {
        setIsUploading(false);
      }
    }
  };

  // 3. Render loading/permission states
  if (hasPermission === null || !device) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#00aaff" />
        <Text style={styles.loadingText}>Loading Camera...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
        <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>No access to camera.</Text>
            <Text style={styles.loadingText}>Please grant camera permission in your device settings.</Text>
        </View>
    );
  }

  // 4. Render the camera UI
  return (
    <View style={styles.container}>
      <Text style={styles.instruction}>Position your face in the circle and take image</Text>
      <View style={styles.circleWrapper}>
        <Camera
          ref={cameraRef}
          style={styles.camera}
          device={device}
          isActive={true}
          photo={true}
        />
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.captureButton, isUploading && styles.disabledButton]} 
          onPress={captureAndUploadPhoto}
          disabled={isUploading}
        >
          {isUploading ? (
            <ActivityIndicator size="small" color="#ffffff" />
          ) : (
            <View style={styles.innerButton}>
              <FontAwesome name="camera" size={35} color="#00aaff" />
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

// 5. Add styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: '#f0f0f0',
    gap: 15,
    paddingHorizontal: 20,
  },
  loadingText: {
    fontSize: 18,
    color: "#333",
    textAlign: 'center',
  },
  instruction: {
    fontSize: 20,
    color: "#555",
    textAlign: 'center',
    fontWeight: '500',
    position: 'absolute',
    top: '15%',
  },
  circleWrapper: {
    width: 320,
    height: 320,
    borderRadius: 160,
    overflow: 'hidden',
    borderWidth: 16,
    borderColor: '#00aaff',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  camera: {
    width: '100%',
    height: '100%',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 50,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureButton: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'white',
    backgroundColor: '#00aaff',
  },
  disabledButton: {
    backgroundColor: 'rgba(100, 100, 100, 0.5)',
  },
  innerButton: {
    width: 80,
    height: 80,
    borderRadius: 45,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

