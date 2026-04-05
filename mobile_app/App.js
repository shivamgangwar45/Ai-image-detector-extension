import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';

export default function App() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // 🌐 Backend se connect karne ka function
  const scanImage = async () => {
    if (!url) {
      Alert.alert("Error", "Please paste an image URL first!");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      // DHYAN DEIN: Agar phone par test karna ho, toh 'localhost' ki jagah apne laptop ka IP address dalein (e.g., 192.168.1.5)
      const response = await fetch('http://10.0.2.2:8000/detect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url })
      });
      
      const data = await response.json();
      setResult(data);
    } catch (error) {
      Alert.alert("Server Error", "Backend is not running or unreachable.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* App Header */}
      <View style={styles.header}>
        <Text style={styles.title}>🛡️ Tech Titans</Text>
        <Text style={styles.subtitle}>Mobile AI Scanner</Text>
      </View>

      {/* Input Section */}
      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.input}
          placeholder="Paste Instagram/Image Link here..."
          placeholderTextColor="#94a3b8"
          value={url}
          onChangeText={setUrl}
        />
        
        <TouchableOpacity style={styles.button} onPress={scanImage}>
          <Text style={styles.buttonText}>Scan Now</Text>
        </TouchableOpacity>
      </View>

      {/* Loader */}
      {loading && <ActivityIndicator size="large" color="#3b82f6" style={{ marginTop: 20 }} />}

      {/* Result Card */}
      {result && (
        <View style={[styles.resultCard, result.status.includes('AI') ? styles.fakeCard : styles.realCard]}>
          <Text style={styles.resultTitle}>{result.status}</Text>
          <Text style={styles.resultDetails}>Confidence: {(result.score * 100).toFixed(1)}%</Text>
          <Text style={styles.resultDetails}>{result.details}</Text>
        </View>
      )}
    </View>
  );
}

// 🎨 App UI Design (Styles)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', padding: 20, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 40 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#3b82f6' },
  subtitle: { fontSize: 16, color: '#94a3b8', marginTop: 5 },
  inputContainer: { width: '100%' },
  input: { backgroundColor: '#1e293b', color: '#fff', padding: 15, borderRadius: 10, borderWidth: 1, borderColor: '#334155', marginBottom: 20, fontSize: 16 },
  button: { backgroundColor: '#3b82f6', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  resultCard: { marginTop: 30, padding: 20, borderRadius: 12, alignItems: 'center', borderWidth: 1 },
  realCard: { backgroundColor: 'rgba(34, 197, 94, 0.1)', borderColor: '#22c55e' },
  fakeCard: { backgroundColor: 'rgba(239, 68, 68, 0.1)', borderColor: '#ef4444' },
  resultTitle: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  resultDetails: { fontSize: 14, color: '#cbd5e1', textAlign: 'center', marginTop: 5 }
});