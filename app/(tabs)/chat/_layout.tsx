import { Stack, Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function ChatLayout() {
  return (
    <Stack screenOptions={{ 
        headerShown: true,
        headerStyle:{backgroundColor:'#146'},
        title:'Chat VN',
        headerTintColor:'#4ac',
        headerRight: () => 
        <Link href='/'>
          <Ionicons style={{paddingHorizontal: 8}} name='home' size={24} color='#4ac'/>
        </Link>
    }} 
    />
  )    
}
    