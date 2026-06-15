import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Ionicons from '@expo/vector-icons/Ionicons';

// Import das telas existentes
import Login from '../pages/login';
import dashboard from '../pages/dashboard.jsx';
import Cadastro from '../pages/cadastro';
import Registro from '../pages/registro';
import relatorio from '../pages/relatorio';
import Relatorio from '../pages/relatorio';

// Import dos navegadores
const Stack = createStackNavigator();
const Draw = createDrawerNavigator();

function MenuSuperior() {
    return (
        <Draw.Navigator
            screenOptions={({ route }) => ({
                headerShown: true,
                drawerActiveTintColor: '#FF914D',
                drawerInactiveTintColor: '#777',
                drawerIcon: ({ color, size, focused }) => {
                    let nomeIcone = 'menu-outline';

                    if (route.name === 'Estação Meteorológica') {
                        nomeIcone = focused ? 'book' : 'book-outline';
                    }
                    
                    if (route.name === 'Relatório') {
                        nomeIcone = focused ? 'people' : 'people-outline';
                    }
                    return <Ionicons name={nomeIcone} size={size} color={color} />;
                }
            })}
        > 
            <Draw.Screen name='Estação Meteorológica' component={dashboard} options={{ headerTitleAlign: 'center' }} />
            <Draw.Screen name='Relatório' component={relatorio} />
            <Draw.Screen name='Cadastro' component={Cadastro} />
            <Draw.Screen name='Relatorio' component={Relatorio} />
        </Draw.Navigator>
    );
}

export default function Rotas() {
    return (
        <Stack.Navigator>
            <Stack.Screen name='Login' component={Login} options={{ headerShown: false }} />
            <Stack.Screen name='Registro' component={Registro} options={{ title: 'Cadastro de usuário' }} />
            <Stack.Screen name='Principal' component={MenuSuperior} options={{ headerShown: false, title: '' }} />
        </Stack.Navigator>
    );
}