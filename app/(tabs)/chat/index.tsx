
import {View, Text, TextInput, Pressable, ScrollView, StyleSheet} from 'react-native';
import { useState } from 'react';
import { type Message } from '@/app/lib/chat-lib';
import { Ionicons } from '@expo/vector-icons';
import {sendMessage} from '@/app/lib/chat-lib';

import Markdown from 'react-native-markdown-display';


export default function Chat() {

  const [history, setHistory] = useState<Message[]>([]);
  const [userText, setUserText] = useState('');
  const [streamingText, setStreamingText] = useState('');
  const [streaming, setStreaming] = useState(false);
  

  const messages = [...history, {role:'user', text:userText}];

  
  async function handleMessages() {
    setUserText('');
    const response = await sendMessage(messages);
    const data = await response.json();
    const modelText: string = data.modelText;
    if (modelText) {
      console.log("User text:", userText);
      console.log("Model text:", modelText);
      setHistory([...messages, {role:'model', text:modelText}]);    
    }      
  }
  return (
      <View style={styles.container}>         
          <View style={styles.userInputContainer}>
              <TextInput
                  value={userText} 
                  onChangeText={(text) => setUserText(text)}
                  // onBlur={(e: any) => setUserText(e.target.value)}
                  multiline={true} 
                  numberOfLines={2}
                  placeholder='Ask anything' 
                  placeholderTextColor='#baa'
                  style={{ flex:1, padding: 4, fontSize: 16, color:'#bcc'}} />
              <Pressable onPress={() => setUserText('')} style={{width:32, height:32, padding:4, borderRadius:4}}> 
                  <Ionicons name='trash-bin-outline' size={20} color='#bbcccc' />
              </Pressable>
              <Pressable onPress={handleMessages} style={{width:32, height:32, padding:4, borderRadius:4}} disabled={!userText}> 
                  <Ionicons name='send-sharp' size={24} color='#bcc' />
              </Pressable>    
          </View> 
          <ScrollView style={styles.historyContainer}>
            { messages.map((message, index) => 
                message.role==='user' ? 
                  <Text key={index} style={styles.userText}>{message.text}</Text>
                  : <Markdown 
                      key={index} 
                      style={{body: styles.modelText}}>
                        {message.text}
                    </Markdown>
              )                
            }
          </ScrollView>
      </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 8, gap: 16,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  historyContainer: {
    flex: 1,
    width:'85%',
    gap: 18,
  },
  userInputContainer: {  
    flexDirection:'row', 
    width:'85%',
    justifyContent:'flex-start', 
    alignItems:'center', padding: 4, gap: 8,
    borderWidth: .5, borderRadius:4, borderColor:'#789' 
  },
  userText: {
    backgroundColor:'#333',
    paddingHorizontal:4,
    marginVertical: 4,
    borderRadius:4,
    color: '#11d0cf',
    fontWeight:'400',
    textAlign:'right',
  },
  modelText: {
    backgroundColor:'#124',
    paddingHorizontal:8,
    borderRadius:8,
     marginVertical: 4,
    color: '#4cf',
  }
});
