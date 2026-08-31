
import { StyleSheet, Text, View, Button, FlatList, TextInput, Pressable } from 'react-native';
import { useState } from 'react';
import {
  SafeAreaView,
  SafeAreaProvider,
} from 'react-native-safe-area-context';



export default function App() {
  type OstosItem = {
    ostos: string
  }

  const [ostos, setOstos] = useState<OstosItem>({ ostos: "" });
  const [ostot, setOstot] = useState<OstosItem[]>([]);

  const lisaa = () => {
    setOstot([...ostot, ostos]);
    setOstos({ ostos: "" });
  };

  const tyhjenna = () => {
    setOstot([])
  }

  return (
    <SafeAreaProvider>

      <SafeAreaView style={styles.container}>
        <TextInput style={styles.input}
          value={ostos.ostos}
          onChangeText={text => setOstos({ ...ostos, ostos: text })}
        />
        <View style={styles.buttons}>
          <Pressable onPress={lisaa} style= {styles.button}>
            <Text style={styles.buttonText}>ADD</Text>
          </Pressable>
          <Pressable onPress={tyhjenna} style= {styles.button}>
            <Text style={styles.buttonText}>CLEAR</Text>
          </Pressable>
        </View>
        <View>
          <Text style={styles.header}>Shopping list</Text>
        </View>
        <FlatList
          data={ostot}
          renderItem={({ item }) =>
            <View>
              <Text>{item.ostos}</Text>
            </View>
          }
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    height: 40,
    width: 300,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  buttons: {
    flexDirection: 'row',
    paddingTop: 20
  },
  button: {
    backgroundColor: 'blue',
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
color: 'white'
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'blue',
    paddingTop: 50
  },
  
});
