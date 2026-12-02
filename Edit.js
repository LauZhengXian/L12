import React, {useState} from 'react';
import {
    View,
    Text,
    TextInput,
    Button,
    Image,
    StyleSheet,
    Alert
} from 'react-native';
import {datasource} from './Data.js';

const Edit = ({navigation, route}) => {

    const [name, setName] = useState(route.params.key);
    const [image, setImage] = useState(route.params.image);

    return (
        <View style={styles.container}>

            <Image
                source={{uri: image}}
                style={styles.image}
                resizeMode="contain"
            />

            <Text style={styles.label}>Pokemon Name:</Text>

            <TextInput
                style={styles.input}
                value={name}
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.label}>Image URL:</Text>

            <TextInput
                style={styles.input}
                value={image}
                onChangeText={(text) => setImage(text)}
            />

            <View style={styles.buttonRow}>

                <View style={styles.button}>
                    <Button title="Save" color="#26854A"
                            onPress={() => {
                                let indexnum = 1;

                                if(route.params.type == "ELECTRIC") {
                                    indexnum = 0;
                                }

                                datasource[indexnum].data[route.params.index].key = name;
                                datasource[indexnum].data[route.params.index].image = image;

                                navigation.navigate("Home");
                            }}
                    />
                </View>

                <View style={styles.button}>
                    <Button title="Delete" color="#C62828"
                            onPress={() => {
                                let indexnum = 1;

                                if(route.params.type == "ELECTRIC") {
                                    indexnum = 0;
                                }

                                Alert.alert("Are you sure?", "",
                                    [
                                        {text: "Yes", onPress: () => {
                                                datasource[indexnum].data.splice(route.params.index, 1);
                                                navigation.navigate("Home");
                                            }},
                                        {text: "No"}
                                    ]
                                );
                            }}
                    />
                </View>

            </View>

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#20242C',
    },

    image: {
        width: 180,
        height: 250,
        alignSelf: 'center',
        marginBottom: 20,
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

    buttonRow: {
        flexDirection: 'row',
    },

    button: {
        flex: 1,
        margin: 5,
    },
});
export default Edit;