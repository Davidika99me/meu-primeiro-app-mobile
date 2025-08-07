import { View,Text,StyleSheet,Image, TouchableOpacity,Modal } from "react-native"
import Slider from '@react-native-community/slider'
import { useState } from "react"
import {ModalPassword} from '../../components/Modal'
let charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export function Home() {

  const [size,setSize] = useState(6);
  const [passwordval,setPasswordVal] = useState("");
  const [modal,setModal] = useState(false);
  

  function generatepassword(){
    let password ="";
    for(let i = 0,n = charset.length; i<size; i++){
      password+= charset.charAt(Math.floor(Math.random()*n))
    };
   setPasswordVal(password);
   setModal(true);
  }
  return(
    <View style={styles.container}>
      
      <Image source={require("../../../assets/Cadeado.png")} 
      style={styles.logo}
      resizeMode="contain"
      ></Image>
      <Text style={styles.title}>{size} caracteres</Text>
  
      <View style={styles.area}>
      <Slider
        style={{height: 60}}
        minimumValue={6}
        maximumValue={20}
        minimumTrackTintColor="#1EB1FC"
        maximumTrackTintColor="#8E8E93"
        thumbTintColor="#1EB1FC"
        value={size}
        onValueChange={(value) => setSize(Math.floor(value))}

    />
    </View>
<TouchableOpacity style={styles.button} onPress={generatepassword}>
  <Text style={styles.btnTxt}>Gerar Senha</Text>
</TouchableOpacity>
  
   <Modal visible={modal} animationType="fade" transparent={true}>
<ModalPassword password={passwordval} handleclose={()=> setModal(false)}/>
   </Modal>

   </View>

  )
 
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#f3f3f3",
    justifyContent:'center',
    alignItems:'center'
  },  
  logo:{
    width: 350, 
    height: 300, 
    marginBottom:40,
  },
  title:{
  marginBottom:10,
  fontSize:30
  },
  area:{
  marginTop:30,
  width:'80%',
  backgroundColor:'#fff',
  borderRadius:10,
  padding:8,
  },
button:{
marginTop:40,
backgroundColor:'blue',
width:'60%',
height:50,
alignItems:'center',
justifyContent:'center',
borderRadius:10,
},
btnTxt:{
  color:'#fff',
 fontSize:20,
fontWeight:'bold'
 
},
  })