import { useState, useEffect } from 'react';

export default function Dashboard({ token, setToken }) {
    const [obras, setObras] = useState([]);
    const [cargando, setCargando] = useState(true);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setToken(null);
    };

    useEffect(() => {
        const fetchObras = async () => {
            try {
                const response = await fetch('http://localhost:3000/obras',{
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                
                const data = await response.json();

                if(data.success) {
                    setObras(data.data);
                }else{
                    console.error(data.message);
                }
            }catch(error){
                console.error('Error al traer obras:', error);
            }finally{
                setCargando(false);
            }
        };

        fetchObras();
    }, [token]);

    return (
        <section className = "dashboard-section">
            <header className = "dashboard-header">
                <h2>Mis Obras</h2>
                <button onClick={handleLogout} className="logout-button"> Cerrar Sesion</button>
            </header>

            {cargando ? (
                <p>Cargando obras...</p>
            ) : obras.length === 0 ? (
                <p>No tenes obras creadas todavia.</p>
            ) : (
                <div className="obras-grid">
                    {
                        obras.map((obra) => (
                            <article key={obra._id} className="obra-card">
                                <h3>{obra.nombre}</h3>
                                <p><strong>Ubicacion:</strong>{obra.ubicacion}</p>
                                <p><strong>Presupuesto:</strong> ${obra.presupuesto}</p>
                                <p><strong>Avance:</strong> {obra.porcentajeAvance}%</p>
                                <span className={`estado-badge ${obra.estado === 'FINALIZADA' ? 'finalizada' :'en-progreso' }`}>

                                    {obra.estado.replace('_', ' ')}
                                </span>
                            </article>
                        ))
                    }

                </div>
            )}
        </section>
    );
};