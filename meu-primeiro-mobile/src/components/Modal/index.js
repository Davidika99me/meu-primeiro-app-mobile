import { View,Text,StyleSheet,TouchableOpacity,Pressable } from "react-native";
import * as Clipboard from 'expo-clipboard'
import useStorage from '../../hooks/useStorage'
export function ModalPassword({password,handleclose}){

    const {saveItem} = useStorage();
    async function HandleCopy(){
        await Clipboard.setStringAsync(password);
        await saveItem("@pass",password)
        alert("Copiado com sucesso!");
       
        handleclose();
    }

    return(
        <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Senha Gerada!</Text>
        <Pressable style={styles.innerPassword} onLongPress={HandleCopy}>
            <Text style={styles.text}>{password}</Text>
        </Pressable>
        <View style={styles.area} >
        <TouchableOpacity style={styles.button}>
           <Text style={styles.txt} onPress={handleclose}>Voltar</Text>
         </TouchableOpacity>

         <TouchableOpacity style={[styles.button, styles.save]}>
           <Text style={styles.save} onPress={HandleCopy}>Salvar Senha</Text>
         </TouchableOpacity>
        </View>
      </View>
        </View>
    )
}

const styles = StyleSheet.create({
container:{
    backgroundColor:"rgba(24,24,24,0.6)",
    flex:1,
    alignItems:'center',
    justifyContent:'center',
},
content:{
backgroundColor:"#fff",
width:"90%",
paddingTop:24,
paddingBottom:24,
alignItems:'center',
justifyContent:'center',
borderRadius:10
},
title:{
fontSize:20,
fontWeight:'bold',
color:'#000',
marginBottom:20
},
innerPassword:{
    backgroundColor:'#0e0e0e',
    width:"90%",
    padding:14,
     borderRadius:10,
     marginBottom:10
},
text:{
 color:'#fff',
 textAlign:'center' 
},
area:{
 flexDirection:'row',
 width:"90%",
 marginTop:8,
 alignItems:'center',
 justifyContent:'space-between' 
},
button:{
   flex:1,
   alignItems:'center',
   marginTop:14,
   marginBottom:14,
   padding:8,
   borderRadius:10
},
save:{
    backgroundColor:'#392de9',
    color:'#fff',
    fontWeight:'bold',
    
},
txt:{
    fontWeight:'bold'
}
})
