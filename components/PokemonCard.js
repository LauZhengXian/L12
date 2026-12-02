
import React from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    Alert
} from 'react-native';

const PokemonCard = ({name, picture, onPress}) => {
    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
        >
            <Text style={styles.name}>{name}</Text>

            <Image
                source={{uri: picture}}
                style={styles.image}
                resizeMode="contain"
            />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#343943',
        borderWidth: 1,
        borderColor: '#555555',
        borderRadius: 12,
        padding: 15,
        marginBottom: 10,
    },

    name: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
        margin: 10,
        flex: 1,
    },

    image: {
        width: 140,
        height: 190,
    },
});

export default PokemonCard;
