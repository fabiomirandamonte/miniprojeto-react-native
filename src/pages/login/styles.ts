import {Dimensions, StyleSheet} from 'react-native';
import { themas } from '../../global/themes';

export const style = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    boxTop: {
        height: Dimensions.get('window').height / 3,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    boxMid: {
        height: Dimensions.get('window').height / 4,
        width: '100%',
        paddingHorizontal: 37,
    },
    boxBottom: {
        height: Dimensions.get('window').height / 3,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: 20,
        
    },
    logo:{
        width: 80,
        height: 80,
    },
    text:{
        fontWeight: 'bold',
        marginTop: 40,
        fontSize: 18,
    },
    titleInput:{
        marginLeft: 5,
        color: themas.Colors.gray,
        marginTop: 20,
    },
    BoxInput:{
        width: '100%',
        height: 40,
        borderWidth: 1,
        borderRadius: 40,
        marginTop: 10,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        backgroundColor: themas.Colors.lightGray,
        borderColor: themas.Colors.lightGray,
    },
    input:{
        height: '100%',
        width: '100%',
        paddingLeft: 5,
        borderRadius: 40,
    },
    button:{
    width: 250,
    height: 50,
    backgroundColor: themas.Colors.primary, 
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
        shadowColor: "#000",
    shadowOffset: {
	    width: 0,
	    height: 6,
    },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 12,

    },
    buttonText:{
        fontSize: 18,
        color: '#ffff',
        fontWeight: 'bold',
    },
    textBottom:{
        fontSize: 16,
        color: themas.Colors.gray,
        marginBottom: 40,
    },
});