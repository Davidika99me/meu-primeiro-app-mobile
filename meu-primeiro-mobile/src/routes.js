import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import {Home} from './pages/home'
import {Passwords} from './pages/passwords'
import {Ionicons} from '@expo/vector-icons'
const Tab = createBottomTabNavigator();

export function Routes () {
    return(
        <Tab.Navigator>
            <Tab.Screen
            name='Home'
            component={Home}
            options={{
                headerShown:false,
                tabBarLabelStyle: {
                    fontSize: 14,
                  },
                tabBarIcon: ({ focused, color }) => {
                    const iconSize = 20;
                    return (
                      <Ionicons
                        size={iconSize}
                        color={color}
                        name={focused ? 'home' : 'home-outline'}
                      />
     ) }}}/>
             <Tab.Screen
            name='Paswords'
            component={Passwords}
            options={{
                headerShown:false,
                tabBarLabelStyle: {
                    fontSize: 14,
                  },
                tabBarIcon: ({ focused, color }) => {
                    const iconSize = 20;
                    return (
                      <Ionicons
                        size={iconSize}
                        color={color}
                        name={focused ? 'lock-closed' : 'lock-closed-outline'}
                      />
     ) }}}/>
        </Tab.Navigator>
    )
}