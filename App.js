// import React from 'react';
// import { StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   return (
//       <View style={styles.container}>
//             <Text style={styles.title}>Halo World</Text>
//                   <Text style={styles.subtitle}>Aplikasi React Native</Text>
//                       </View>
//                         );
//                         }

//                         const styles = StyleSheet.create({
//                           container: {
//                               flex: 1,
//                                   backgroundColor: '#2196F3',
//                                       alignItems: 'center',
//                                           justifyContent: 'center',
//                                             },
//                                               title: {
//                                                   fontSize: 30,
//                                                       color: '#ffffff',
//                                                           fontWeight: 'bold',
//                                                             },
//                                                               subtitle: {
//                                                                   fontSize: 16,
//                                                                       color: '#eeeeee',
//                                                                           marginTop: 10,
//                                                                             },
//                                                                             });

import Home from "./pages/Home";

export default function App(){
  return <Home />;
}