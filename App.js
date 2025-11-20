import React from 'react';
import {
    SectionList,
    ToastAndroid,
    FlatList,
    StyleSheet,
    StatusBar,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

//https://reactnative.dev/docs/sectionlist
const datasource = [
    {key: 'a'},
    {key: 'b'},
    {key: 'c'},
    {key: 'd'},
    {key: 'e'},
    {key: 'f'},
    {key: 'g'},
    {key: 'h'},
    {key: 'i'},
    {key: 'j'},
    {key: 'k'},
    {key: 'l'},
    {key: 'm'},
    {key: 'n'},
    {key: 'o'},
    {key: 'p'},
    {key: 'q'},
    {key: 'r'},
    {key: 's'},
    {key: 't'},
    {key: 'u'},
    {key: 'v'},
    {key: 'w'},
    {key: 'x'},
    {key: 'y'},
    {key: 'z'},
];

//step 3 - Create StyleSheet
const styles = StyleSheet.create({
    textStyle: {
        fontSize: 25,
        margin: 10,
        textAlign: 'left',
    },
    opacityStyle: {
        borderWidth: 3,
    }
});

const handler = () => {
    ToastAndroid.show('A pikachu appeared nearby !', ToastAndroid.SHORT);
}

// step 4 - Create Render
const renderItem = ({item}) => {
    return (
        <TouchableOpacity style={styles.opacityStyle} onPress={handler}>
            <Text style={styles.textStyle}>{item.key}</Text>
        </TouchableOpacity>
    );
};

//Step 5 - Add FlatList component in main View
const App = () => {
    return (
        <View>
            <Text> THIS IS EXERCISE 09 </Text>
            <FlatList data={datasource} renderItem={renderItem} />
        </View>
    );
};

export default App;
