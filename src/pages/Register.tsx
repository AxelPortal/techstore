import {useState} from 'react'
import api from '../service/api';
import {Link} from 'react-router-dom';
import {useNavigate} from 'react-router-dom';

export default function Register(){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert('Las contraseñas no coinciden');
            return;
        }
        try{
            await api.post('/auth/register', { fullName, email, password });
            alert('Registro exitoso. Ahora puedes iniciar sesión.');
            navigate('/login'); // Redirect to login after successful registration
        }
        catch (error: any){
            const errorMessage = error.response?.data?.error || 'Error al registrarse';
            alert(`Error en Registro: ${errorMessage}`);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-sm">
                <h2 className="text-2xl font-bold mb-6 text-center">TechStore</h2>
                <input
                    type="text" placeholder="Nombre completo" value={fullName} onChange={(e) => setFullName(e.target.value)}
                    className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="email" placeholder="Correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="password" placeholder="Confirmar Contraseña" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button type="submit" className="w-full bg-blue-500 text-white p-3 rounded hover:bg-blue-600 transition duration-300">
                    Registrarse
                </button>
                <p className="mt-4 text-center text-gray-600">
                    ¿Ya tienes una cuenta? <Link to="/login" className="text-blue-500 hover:underline">Inicia sesión</Link>
                </p>
            </form>

        </div>
    );

}