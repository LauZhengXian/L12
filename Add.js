import React, {useState} from 'react';
import {View, Text, TextInput, Button, StyleSheet} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from './Data.js';

const Add = ({navigation}) => {

    const [name, setName] = useState("");
    const [image, setImage] = useState("");
    const [type, setType] = useState("ELECTRIC");

    return (
        <View style={styles.container}>

            <Text style={styles.label}>Pokemon Name:</Text>

            <TextInput
                style={styles.input}
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.label}>Image URL:</Text>

            <TextInput
                style={styles.input}
                onChangeText={(text) => setImage(text)}
            />

            <Text style={styles.label}>Pokemon Type:</Text>

            <Picker
                style={styles.picker}
                selectedValue={type}
                onValueChange={(text) => setType(text)}
            >
                <Picker.Item label="Electric" value="ELECTRIC"/>
                <Picker.Item label="Fire" value="FIRE"/>
            </Picker>

            <Button title="Submit" color="#C62828"
                    onPress={() => {
                        let item = {key: name, image: image};
                        let indexnum = 1;

                        if(type == "ELECTRIC") {
                            indexnum = 0;
                        }

                        datasource[indexnum].data.push(item);
                        navigation.navigate("Home");
                    }}
            />

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#20242C',
    },

    label: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 8,
    },

    input: {
        borderWidth: 1,
        borderColor: '#555555',
        backgroundColor: '#343943',
        color: 'white',
        padding: 12,
        marginBottom: 20,
        borderRadius: 10,
    },

    picker: {
        backgroundColor: '#343943',
        color: 'white',
        marginBottom: 20,
    },
});

export default Add;