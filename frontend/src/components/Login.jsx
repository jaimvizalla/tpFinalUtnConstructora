import { useState } from 'react';

export default function Login({ setToken }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [cargando, setCargando] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setCargando(true);
        setMensaje('');

        try{
            const responses = await fetch('http://localhost:3000/users/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await responses.json();

            if (data.success){
                localStorage.setItem('token', data.data.token);
                setToken(data.data.token);
                setMensaje('¡Login exitoso! Token guardado.');
            } else{
                setMensaje(data.message || 'Credenciales invalidas');
            }
        } catch(error){
            console.log(error)
            setMensaje('Error al conectar con el servidor.');
        }finally{
            setCargando(false);
        }
     
};

return(
    <section className='login-section'>
        <h2 className='login-title'>Iniciar Sesiin</h2>

        <form onSubmit = {handleLogin} className='login-form'>
            <input 
                type='email'
                placeholder='Correo electrico'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className='login-input'
            />
            <input
                type='password'
                placeholder='Constraseña'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className='login-input'
            />

            <button
                type='submit'
                disabled={cargando}
                className='login-button'
            >
                {cargando ? 'Ingresando...' : 'Ingresar'}
            </button>
        </form>

        {mensaje && (
            <p className={`login-message ${mensaje.includes('exitoso') ? 'succes' : 'error'}`}>
                {mensaje}
            </p>
        )}-
    </section>
    );
}