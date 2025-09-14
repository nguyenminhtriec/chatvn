import { View, StyleSheet, Text, Image } from "react-native";
import {Link} from 'expo-router';


export default function Index() {

  const PlaceholderImage = require('@/assets/images/bg-onthesand.png');
 
  return ( 
      <View style={styles.container}>
        <Image source={PlaceholderImage} style={{borderRadius: 16}} />
        <Text style={styles.text}>Welcom to ChatVN</Text>
        <Link href='/chat'><Text style={styles.link}>Start Chat</Text></Link>
      </View>     
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
    justifyContent: 'center',
    gap:16,
  },
    imageContainer: {
    flex: 1,
  },
  image: {
    width: 320,
    height: 440,
    borderRadius: 18,
  },
  text: {
    fontSize:16,
    fontWeight:'bold',
    color:'#18a',
  },
  link: {
    fontSize:16,
    fontWeight:'bold',
    color:'#18a',
    textDecorationLine:'underline',
  },
    footerContainer: {
    flex: 1 / 3,
    alignItems: 'center',
  },
  optionsContainer: {
    position: 'absolute',
    bottom: 80,
  },
  optionsRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  
});
