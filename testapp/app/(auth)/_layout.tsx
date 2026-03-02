import { useAuth } from "@clerk/clerk-expo"
import {Stack, Redirect} from "expo-router"

export default function AuthRoutesLayout(){
    const { isSignedIn, isLoaded } = useAuth();

    if(!isLoaded) return null;

    if(isSignedIn){
        return <Redirect href={'/(tabs)'}/>;
    }

    return <Stack screenOptions={{ headerShown: false }} />
}