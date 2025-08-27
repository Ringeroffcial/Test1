import { View, Text, TextInput, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import React, { useState, useEffect } from 'react';

const HomeScreen = ({ navigation }) => {
  const [data, setData] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleInput = (value) => {
    setInput(value);
  };

  useEffect(() => {
    const fetchAPI = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products/');
        if (!response.ok) {
          throw new Error('Something Went Wrong');
        }
        const data = await response.json();
        setData(data);
        setLoading(false);
      } catch (e) {
        setError(e.message);
        setLoading(false);
      }
    };
    fetchAPI();
  }, []);

  if (loading) return <Text style={styles.center}>Loading Data...</Text>;
  if (error) return <Text style={styles.center}>Error: {error}</Text>;

  const filteredValues = data.filter((item) =>
    item.title.toLowerCase().includes(input.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <TextInput
        value={input}
        onChangeText={handleInput}
        placeholder="Enter product name..."
        style={styles.input}
      />

      <FlatList
        data={filteredValues}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('Details', { id: item.id })}>
            <View style={styles.item}>
              <Image source={{ uri: item.image }} style={styles.image} />
              <Text style={styles.title}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
  },
  item: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  image: {
    width: 60,
    height: 60,
    marginRight: 15,
    resizeMode: 'contain',
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },
  center: {
    marginTop: 50,
    textAlign: 'center',
    fontSize: 16,
  },
});

export default HomeScreen;