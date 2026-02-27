/*
Aula 02 - componente View
Autor - Vinicius Gabriel da Silva e Vinicius Silva de Andrade
Data - 27/02/2026
*/

// importar a biblioteca geral do React
import React from "react";
// importar os componentes NECESSÁRIOS
import { View, Text } from "react-native";

function App() {
  return (
    <View style={{backgroundColor:'blue', height:"100%", width:'300px'}}>
      <View style={{ backgroundColor: 'orange', width:"100%" ,  height:"20%" }} />
      <View style={{ backgroundColor: 'yellow', width:'100px' , height:"70%"}} >
       <Text>COMPONENTE VIEW</Text>
        <Text>Vinicius Gabriel da Silva</Text>
        <Text>27/02/2026</Text>
        </View>
      <View style={{ backgroundColor: 'red', height:"10%", width: '200px' }}>
        <Text>COMPONENTE VIEW</Text>
        <Text>Vinicius Gabriel da Silva</Text>
        <Text>27/02/2026</Text>
      </View>
    </View>
  );
}

export default App;