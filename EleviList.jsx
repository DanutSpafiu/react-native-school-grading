import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
const API_BASE_URL = 'https://interestuarine-tragically-karl.ngrok-free.dev/elevi';
function EleviList() {
  const [elevi, setElevi] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect( () => {
    fetch(API_BASE_URL)
    .then( (response) => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then( (data) => {
      setElevi(data);
      setIsLoading(false);
    })
    .catch(err => {
				console.error("Fetch error:", err);
				setError(err.message);
				setIsLoading(false);
			});
  }, [])
  if(isLoading) {
    return( 
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    )
  }
  if (error) {
		return (
    <View style={styles.container}>
      <Text>Eroare la incarcarea datelor: {error}</Text>
    </View>
    );
	}

	if (elevi.length === 0) {
		return(
    <View style={styles.container}>
      <Text>Nu exista elevi inregistrati.</Text>
    </View>
    )
	}


return (
    <FlatList
      data={elevi}
      keyExtractor = { (item) => item.id.toString() }
      contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
      renderItem = { ({item}) => (
        <View style={styles.cardContainer}>
          <Text style={styles.elevNume}>👤{item.name}</Text>
          <Text style={styles.elevClasa}>Clasa: {item.clasa}</Text>
        </View>
      )}
    />
)
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    
    cardContainer: { 
        borderWidth: 1, 
        borderColor: '#ccc',
        padding: 15,
        borderRadius: 8,
        maxWidth: 350,
        width: 350,
        marginVertical: 15,
        backgroundColor: '#f7f7f7',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
    },
    
    elevNume: {
        marginBottom: 8,
        color: '#007bff',
        fontSize: 18, 
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        paddingBottom: 5,
        fontWeight: 'bold',
    },

    elevClasa: {
        color: '#555',
        fontSize: 16,
        fontWeight: 'bold',
    },
    

});
export default EleviList;