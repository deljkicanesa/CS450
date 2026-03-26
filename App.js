import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  FlatList, Image, SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function App() {
  const [itemText, setItemText] = useState('');
  const [shoppingList, setShoppingList] = useState([]);

  const addItem = () => {
    if (itemText.trim() === '') return;

    const newItem = {
      id: Date.now().toString(),
      text: itemText,
      done: false,
    };

    setShoppingList([...shoppingList, newItem]);
    setItemText('');
  };

  const toggleDone = (id) => {
    const updatedList = shoppingList.map((item) => {
      if (item.id === id) {
        return { ...item, done: !item.done };
      }
      return item;
    });

    setShoppingList(updatedList);
  };

  const deleteItem = (id) => {
    const updatedList = shoppingList.filter((item) => item.id !== id);
    setShoppingList(updatedList);
  };

  const renderShoppingItem = ({ item }) => {
    return (
      <View style={styles.itemBox}>
        <TouchableOpacity
          style={styles.itemLeft}
          onPress={() => toggleDone(item.id)}
        >
          <Text style={[styles.itemText, item.done && styles.doneText]}>
            {item.text}
          </Text>
        </TouchableOpacity>

        <View style={styles.itemRight}>
          <TouchableOpacity
            style={[styles.checkBox, item.done && styles.checkBoxDone]}
            onPress={() => toggleDone(item.id)}
          >
            <Text style={styles.checkText}>{item.done ? '✓' : ''}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => deleteItem(item.id)}
          >
            <Text style={styles.deleteText}>X</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.phoneFrame}>
        <View style={styles.topBar}>
          <View style={styles.topLeft}>
            <Text style={styles.topTime}>16:21</Text>
            <Text style={styles.topIcon}>◉</Text>
            <Text style={styles.topIcon}>▣</Text>
            <Text style={styles.topIcon}>G</Text>
            <Text style={styles.topDot}>•</Text>
          </View>

          
            <View style={styles.topRight}>
              <Text style={styles.topIcon}>🔇</Text>
              <Image
                source={require('./assets/images/wifi-icon-15.png')}
                style={styles.iconImage}
              />
              <Text style={styles.topIcon}>📶</Text>
              <Text style={styles.topPercent}>56%</Text>
              <Image
                source={require('./assets/images/batery.png')}
                style={styles.batteryImage}
              />
            </View>
            </View>

        <View style={styles.container}>
          <View style={styles.phoneContent}>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="new item"
                placeholderTextColor="#9a9a9a"
                value={itemText}
                onChangeText={setItemText}
              />

              <TouchableOpacity style={styles.addButton} onPress={addItem}>
                <Text style={styles.addButtonText}>ADD ITEM</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.titleBox}>
              <Text style={styles.title}>SHOPPING LIST</Text>
            </View>

            <FlatList
              data={shoppingList}
              keyExtractor={(item) => item.id}
              renderItem={renderShoppingItem}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
          <View style={styles.bottomBar}>
            <Text style={styles.bottomIcon}>|||</Text>
            <Text style={styles.bottomIcon}>○</Text>
            <Text style={styles.bottomIcon}>‹</Text>
          </View>
      </View>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomBar: {
  height: 40,
  borderTopWidth: 1,
  borderColor: '#ccc',
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  backgroundColor: '#f7f7f7',
},

bottomIcon: {
  fontSize: 18,
  color: '#444',
},
  batteryImage: {
  width: 28,
  height: 10,
  marginLeft: -8,
  resizeMode: 'contain',
},
  phoneFrame: {
    width: 320,
    height: 650,
    backgroundColor: '#f7f7f7',
    borderWidth: 4,
    borderColor: '#111',
    borderRadius: 28,
    overflow: 'hidden',
  },
  topBar: {
    height: 34,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f7f7f7',
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topTime: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#222',
    marginRight: 8,
  },
  topIcon: {
    fontSize: 11,
    color: '#222',
    marginRight: 5,
  },
  iconImage: {
  width: 14,
  height: 14,
  marginRight: 5,
  resizeMode: 'contain',
},
  topDot: {
    fontSize: 10,
    color: '#222',
  },
  topPercent: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#222',
    marginLeft: 2,
  },
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
    paddingTop: 18,
    paddingHorizontal: 10,
  },
  phoneContent: {
    width: '100%',
    alignSelf: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 18,
    alignItems: 'stretch',
    width: '100%',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#8f8f8f',
    paddingHorizontal: 10,
    fontSize: 15,
    backgroundColor: '#fff',
    height: 42,
  },
  addButton: {
    width: 92,
    backgroundColor: '#2f8df5',
    justifyContent: 'center',
    alignItems: 'center',
    height: 42,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 11,
  },
  titleBox: {
    width: '100%',
    borderWidth: 1.5,
    borderColor: '#7f7f7f',
    marginBottom: 18,
    marginTop: 4,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111',
    textAlign: 'center',
  },
  itemBox: {
    backgroundColor: '#19b5ee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingLeft: 10,
    paddingRight: 8,
    height: 36,
  },
  itemLeft: {
    flex: 1,
  },
  itemText: {
    color: '#111',
    fontSize: 16,
  },
  doneText: {
    textDecorationLine: 'line-through',
    opacity: 0.5,
  },
  itemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkBox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: '#2a35ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    backgroundColor: '#ffffff',
  },
  checkBoxDone: {
    backgroundColor: '#8fdcff',
  },
  checkText: {
    fontSize: 16,
    color: '#2a35ff',
    fontWeight: 'bold',
  },
  deleteButton: {
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  deleteText: {
    color: '#111',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 2,
  },
});