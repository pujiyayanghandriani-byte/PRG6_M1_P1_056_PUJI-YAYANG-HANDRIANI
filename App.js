// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.judul}>Halo world!</Text>
//       <Text style={styles.subjudul}>Selamat datang di app pertamaku</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#4A90D9',  
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   judul: {
//     fontSize: 28,          
//     color: '#ffffff',      
//     fontWeight: 'bold',
//   },
//   subjudul: {
//     fontSize: 16,
//     color: '#f0f0f0',
//     marginTop: 10,
//   },
// });


import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Halo World</Text>
      <Text style={styles.subtitle}>Aplikasi React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2196F3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 30,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    color: '#eeeeee',
    marginTop: 10,
  },
});