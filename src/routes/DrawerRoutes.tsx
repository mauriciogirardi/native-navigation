import { Home } from '@/app/Home'
import { Product } from '@/app/Product'
import { createDrawerNavigator, DrawerScreenProps } from '@react-navigation/drawer'
import { MaterialIcons } from '@expo/vector-icons'

export type DrawerRouteList = {
  home: undefined
  product?: {
    id: string
  }
}

export type DrawerRoutesProps<T extends keyof DrawerRouteList> = DrawerScreenProps<DrawerRouteList, T>

const Drawer = createDrawerNavigator<DrawerRouteList>()

export function DrawerRoutes() {
  return (
    <Drawer.Navigator 
      initialRouteName='home' 
      screenOptions={{ 
        headerShown: false,
        drawerActiveTintColor: '#679909',
        drawerInactiveTintColor: '#444',
      }}
    >
      <Drawer.Screen 
        name="home" 
        component={Home} 
        options={{
          drawerLabel: 'Início',
          drawerIcon: ({color, size}) => <MaterialIcons name="home" color={color} size={size}/>
        }}
      />
      <Drawer.Screen 
        name="product" 
        component={Product}
        options={{
          drawerLabel: 'Produtos',
          drawerIcon: ({color, size}) => <MaterialIcons name="add-circle" color={color} size={size}/>
        }}
      />
    </Drawer.Navigator>
  )
}