import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";

const index = () => {
  return (
    <KeyboardAvoidingView style={{ flex: 1,  justifyContent: "center", padding: 20  }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
    {/* <View>
      
    </View> */}
    <View style={{ alignItems: "center", marginBottom: 20 }}>
        <Image
          source={ require('../../assets/images/Avaneesh-shukla.png')}
          style={{ borderRadius: 50, marginBottom: 15, height: 100, width: 100 }}
        />
        <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 10 }}>
          Sign In
        </Text>
        <Text style={{color:"#9b9a9a", marginBottom: 20}}>Let's experience the joy of telecare A.I.</Text>
      </View>
        
        <Text style={{ color: "#333", fontWeight: "bold", marginBottom: 5 }}>
          Email Address
        </Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 20,
            paddingHorizontal: 12,
            marginBottom: 20,
          }}
        >
          <Ionicons name="mail-outline" size={22} color="#888" />
          <TextInput placeholder="email@example.com" style={{padding:10, height:50}} />
        </View>

        <Text style={{ color: "#333", fontWeight: "bold", marginBottom: 5 }}>
          Password
        </Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 20,
            paddingHorizontal: 12,
            marginBottom: 20,
          }}
        >
          <Ionicons name="lock-closed-outline" size={22} color="#888" />
          <TextInput placeholder="Enter your password" secureTextEntry style={{padding:10, height:50}}  />
        </View>

        <Pressable>
          <View 
          style={{
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 20,
            justifyContent: "center",
            padding:15,
            backgroundColor: "#07d0cd",
          }}>
            <Text style={{ color: "#ffffff", fontWeight: "bold", fontSize: 16 }}>Sign In </Text>
            <Ionicons name="arrow-forward-outline" size={22} color="#ffffff" />
          </View>
        </Pressable>


      <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 20, padding: 10 }}>
        <Pressable 
        onPress={()=> alert('Google Sign In')}
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 15,
          marginRight: 10,
          borderColor: "#9b9b9b",
        }}>
          <Image source={require('../../assets/images/google-fill.png')}/>
        </Pressable>

        <Pressable 
        onPress={()=> alert('Facebook Sign In')}
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 15,
          marginRight: 10,
          borderColor: "#9b9b9b",
        }}>
          <Image source={require('../../assets/images/facebook-fill.png')}/>
        </Pressable>

        <Pressable 
        onPress={()=>alert('Instagram Sign In')}
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 15,
          borderColor: "#9b9b9b",
        }}>
          <Image source={require('../../assets/images/instagram-fill.png')}/>
        </Pressable>
      </View>
      
      <View style={{ flexDirection: "column", justifyContent: "center",alignItems: "center", marginTop: 20 }}>
        <Text>
          Don't have an account?{" "}
          <Text style={{ color: "#07d0cd" }} onPress={()=> alert('Sign Up')}>
            Sign Up.
          </Text>
        </Text>

        <Text style={{ color: "#07d0cd" }} onPress={()=> alert('Forget Password')}>
          {"\n"}Forgot your password?
        </Text>
      </View>
  </KeyboardAvoidingView>
  );
};

export default index;
