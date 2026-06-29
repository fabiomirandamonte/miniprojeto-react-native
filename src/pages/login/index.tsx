import React from 'react';

import {
    Text,
    View,
    Image,
    TextInput,   
    TouchableOpacity,
    Alert,
    ActivityIndicator,
} from 'react-native';

import { style } from './styles';
import logo from '../../assets/logo.png';
import {MaterialIcons} from '@expo/vector-icons';
import { themas } from '../../global/themes';
import { Input } from '../../components/input';

export default function Login() {

     const [email, setEmail] = React.useState('');
     const [password, setPassword] = React.useState('');
     const [loading, setLoading] = React.useState(false);

     async function getLogin(){
        try {
            setLoading(true);

            if (!email || !password) {
                return Alert.alert('Atenção', 'Preencha todos os campos para continuar');
            }
            setTimeout(() => {
                Alert.alert("Logado com sucesso")
                setLoading(false);
            }, 1500);
            
        } catch (error) {
            console.log(error)
        }
     }
  return (
      <View style={style.container}>
        <View style={style.boxTop}>
            <Image 
                source={logo}
                style={style.logo}
                resizeMode="contain"
            />
            <Text style={style.text}> Bem vindo de volta!</Text>
        </View>
        <View style={style.boxMid}>
            <Input />
        </View>

        <View style={style.boxBottom}>
            <TouchableOpacity style={style.button} onPress={()=>{getLogin()}}>
                {
                    loading?
                        <ActivityIndicator color={"#FFFF"} size={"small"}/>
                    :
                        <Text style={style.buttonText}>Entrar</Text>
                }
            </TouchableOpacity>
        </View>

        <Text style={style.textBottom}>Não tem uma conta? <Text style={{color:themas.Colors.primary}}>Cadastre-se</Text></Text>
      </View>
  );
}
