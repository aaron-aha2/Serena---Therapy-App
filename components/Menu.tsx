import { Feather } from '@expo/vector-icons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Pressable, StyleSheet, View } from 'react-native';

export default function Menu() {
    const navigation = useNavigation();
    
    return (
         <View style={styles.rowContainer}>
          {/* Menu Symbol*/}
            <Pressable onPress={()=> navigation.dispatch(DrawerActions.openDrawer())} style={{paddingRight: 20, paddingTop: 20}}>
                <Feather name="menu" size = {30}></Feather>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    rowContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingTop: 5,
  }
})