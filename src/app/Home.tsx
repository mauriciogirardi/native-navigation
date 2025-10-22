import { ButtonIcon } from "@/components/ButtonIcon";
import { Header } from "@/components/Header";
import { Title } from "@/components/Title";
import { View } from "react-native";
import { DrawerRoutesProps } from "@/routes/DrawerRoutes";

// import { BottomRoutesProps } from "@/routes/BottomRoutes";
// import {  StackRoutesProps } from "@/routes/StackRoutes";
// import { useNavigation } from "@react-navigation/native";

export function Home({ navigation }: DrawerRoutesProps<'home'>) {
  // const navigation = useNavigation()

  return (
    <View style={{ flex: 1, padding: 32, paddingTop: 54 }}>
      <Header>
        <ButtonIcon 
          name="add-circle" 
          onPress={() => navigation.navigate('product', {id: '1981'})}
        />
        <Title>Home</Title>
        <ButtonIcon 
          name="menu" 
          onPress={() => navigation.toggleDrawer()}
        />
      </Header>
    </View>
  )
}