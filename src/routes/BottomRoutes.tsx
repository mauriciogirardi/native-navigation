import { Home } from '@/app/Home'
import { Product } from '@/app/Product'
import { createBottomTabNavigator, BottomTabScreenProps } from '@react-navigation/bottom-tabs'
import { MaterialIcons } from '@expo/vector-icons'

export type BottomRouteList = {
  home: undefined
  product?: {
    id: string
  }
}

export type BottomRoutesProps<T extends keyof BottomRouteList> = BottomTabScreenProps<BottomRouteList, T>

const Tab = createBottomTabNavigator<BottomRouteList>()

export function BottomRoutes() {
  return (
    <Tab.Navigator 
      initialRouteName='home' 
      screenOptions={{ 
        headerShown: false,
        tabBarActiveTintColor: '#679909',
        tabBarInactiveTintColor: '#444',
        tabBarLabelPosition: 'beside-icon'
      }}
    >
      <Tab.Screen 
        name="home" 
        component={Home} 
        options={{
          tabBarLabel: 'Início',
          tabBarIcon: ({color, size}) => <MaterialIcons name="home" color={color} size={size}/>
        }}
      />
      <Tab.Screen 
        name="product" 
        component={Product}
        options={{
          tabBarLabel: 'Produtos',
          tabBarIcon: ({color, size}) => <MaterialIcons name="add-circle" color={color} size={size}/>
        }}
      />
    </Tab.Navigator>
  )
}