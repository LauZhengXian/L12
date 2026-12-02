import React from 'react';
import {StatusBar} from 'expo-status-bar';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

import {
    StyleSheet,
    Text,
    View,
    SectionList,
    TouchableOpacity,
    Alert
} from 'react-native';

import PokemonCard from './components/PokemonCard';
import {datasource} from './Data.js';

const Home = ({navigation}) => {

    const renderItem = ({item, index, section}) => {
        return (
            <PokemonCard
                name={item.key}
                picture={item.image}
                onPress={() => navigation.navigate("Edit", {
                    key: item.key,
                    image: item.image,
                    index: index,
                    type: section.title
                })}
            />
        );
    };

    return (
        <View style={styles.container}>
        <Text style={styles.mainTitle}>POKÉDEX</Text>
        <Text style={styles.subtitle}>My Card Collection</Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("Add")}
            >
                <Text style={styles.buttonText}>
                    ADD POKEMON
                </Text>
            </TouchableOpacity>

            <SectionList
                sections={datasource}
                renderItem={renderItem}
                contentContainerStyle={{padding: 10}}
                renderSectionHeader={({section: {
                    title, bgcolor, icon, iconColor
                }}) => (
                    <View style={[
                        styles.headerText,
                        {backgroundColor: bgcolor}
                    ]}>
                        <FontAwesome6
                            name={icon}
                            size={24}
                            color={iconColor}
                        />
                        <Text style={styles.titleText}>
                            {title}
                        </Text>
                    </View>
                )}
            />

            <StatusBar style="auto"/>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#20242C',
        paddingTop: 10,
    },

    button: {
        backgroundColor: '#C62828',
        padding: 15,
        margin: 10,
        alignItems: 'center',
        borderRadius: 10,
    },

    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },

    headerText: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 10,
        padding: 12,
        borderRadius: 8,
    },

    titleText: {
        fontSize: 20,
        fontWeight: 'bold',
        marginLeft: 8,
    },

    mainTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center',
    },

    subtitle: {
        fontSize: 14,
        color: 'lightgrey',
        textAlign: 'center',
        marginBottom: 10,
    },
});

export default Home;