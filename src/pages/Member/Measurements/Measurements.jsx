import React, {useEffect, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useAuth} from '../../../AuthContext.jsx';
import {CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis} from 'recharts';
import Menu from '../Menu/Menu.jsx';
import AddMeasurementModal from './AddMeasurementModal.jsx';
import './Measurements.css';

const Measurements = () => {
    const navigate = useNavigate();
    const { getToken, logout } = useAuth();

    const [selectedPeriod, setSelectedPeriod] = useState('Wszystkie');
    const [measurements, setMeasurements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        fetchMeasurements();
    }, []);

    const fetchMeasurements = async () => {
        const token = getToken();
        if (!token) {
            navigate('/login');
            return;
        }

        try {
            setLoading(true);
            const response = await fetch('/api/v1/member/measurements', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (response.status === 401) {
                logout();
                navigate('/login');
                return;
            }

            if (!response.ok) {
                throw new Error('Nie udało się pobrać pomiarów');
            }

            const data = await response.json();
            setMeasurements(data.content || []);
            setError(null);
        } catch (err) {
            setError(err.message);
            console.error('Error fetching measurements:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddMeasurement = async (measurementData) => {
        const token = getToken();
        if (!token) {
            navigate('/login');
            return;
        }

        try {
            const response = await fetch('/api/v1/member/measurements', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(measurementData)
            });

            if (response.status === 401) {
                logout();
                navigate('/login');
                return;
            }

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Nie udało się dodać pomiaru');
            }

            // Zamknij modal i odśwież dane
            setIsModalOpen(false);
            await fetchMeasurements();
        } catch (err) {
            throw err; // Przekaż błąd do modala
        }
    };

    // Mapowanie nazw pól z API na polskie nazwy
    const fieldMapping = {
        'arm': 'Ramię',
        'forearm': 'Przedramię',
        'chest': 'Klatka',
        'waist': 'Talia',
        'hips': 'Biodra',
        'thigh': 'Udo',
        'calf': 'Łydka'
    };

    // Kolory dla różnych pomiarów
    const colorMapping = {
        'arm': '#ef4444',
        'forearm': '#f97316',
        'chest': '#3b82f6',
        'waist': '#10b981',
        'hips': '#06b6d4',
        'thigh': '#8b5cf6',
        'calf': '#f59e0b'
    };

    // Przygotowanie danych do wykresu
    // W komponencie Measurements.jsx, zaktualizuj funkcję getChartData:

    const getChartData = () => {
        if (!measurements || measurements.length === 0) return [];

        const sortedMeasurements = [...measurements].sort((a, b) =>
                new Date(a.date) - new Date(b.date)
        );

        if (selectedPeriod === 'Wszystkie') {
            // Dla "Wszystkie" zwróć wszystkie pomiary w jednym obiekcie
            return sortedMeasurements.map(m => ({
                date: formatDate(m.date),
                fullDate: m.date,
                arm: m.arm,
                forearm: m.forearm,
                chest: m.chest,
                waist: m.waist,
                hips: m.hips,
                thigh: m.thigh,
                calf: m.calf
            }));
        }

        // Dla pojedynczego pomiaru
        return sortedMeasurements.map(m => ({
            date: formatDate(m.date),
            value: getValueForPeriod(m, selectedPeriod),
            fullDate: m.date
        })).filter(item => item.value !== null);
    };

    const getValueForPeriod = (measurement, period) => {
        const fieldMap = {
            'Ramię': 'arm',
            'Przedramię': 'forearm',
            'Klatka': 'chest',
            'Talia': 'waist',
            'Biodra': 'hips',
            'Udo': 'thigh',
            'Łydka': 'calf'
        };

        if (period === 'Wszystkie') {
            // Dla "Wszystkie" możemy wyświetlić średnią lub pierwszą dostępną wartość
            const fields = Object.keys(fieldMap);
            for (const field of fields) {
                const apiField = fieldMap[field];
                if (measurement[apiField] !== null && measurement[apiField] !== undefined) {
                    return measurement[apiField];
                }
            }
            return null;
        }

        const apiField = fieldMap[period];
        return measurement[apiField] !== null ? measurement[apiField] : null;
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate();
        const months = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'];
        return `${day} ${months[date.getMonth()]}`;
    };

    // Aktualne pomiary (ostatni wpis)
    const getCurrentMeasurements = () => {
        if (!measurements || measurements.length === 0) return [];

        const latest = measurements.reduce((prev, current) =>
                new Date(current.date) > new Date(prev.date) ? current : prev
        );

        const previous = measurements.length > 1 ? measurements.reduce((prev, current) => {
            const currentDate = new Date(current.date);
            const latestDate = new Date(latest.date);
            const prevDate = new Date(prev.date);

            if (currentDate < latestDate) {
                return currentDate > prevDate ? current : prev;
            }
            return prev;
        }, measurements[0]) : null;

        return Object.entries(fieldMapping).map(([apiField, polishName]) => {
            const currentValue = latest[apiField];
            const previousValue = previous ? previous[apiField] : null;

            let change = 0;
            if (currentValue !== null && previousValue !== null) {
                change = parseFloat((currentValue - previousValue).toFixed(1));
            }

            return {
                id: apiField,
                name: polishName,
                label: 'Obwód',
                value: currentValue !== null ? currentValue : 0,
                change: change,
                color: colorMapping[apiField]
            };
        }).filter(m => m.value !== null && m.value !== 0);
    };

    const getDateRange = () => {
        if (!measurements || measurements.length === 0) {
            return {
                start: 'Brak danych',
                end: 'Brak danych'
            };
        }

        const dates = measurements.map(m => new Date(m.date)).sort((a, b) => b - a);
        const formatFullDate = (date) => {
            const day = date.getDate();
            const months = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca',
                'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
            return `${day} ${months[date.getMonth()]} ${date.getFullYear()}`;
        };

        return {
            start: formatFullDate(dates[0]),
            end: formatFullDate(dates[dates.length - 1])
        };
    };

    const periods = ['Wszystkie', 'Ramię', 'Przedramię', 'Klatka', 'Talia', 'Biodra', 'Udo', 'Łydka'];
    const chartData = getChartData();
    const currentMeasurements = getCurrentMeasurements();
    const dateRange = getDateRange();

    // Kolor linii na wykresie w zależności od wybranego okresu
    const getLineColor = () => {
        if (selectedPeriod === 'Wszystkie') return '#6366f1';
        const fieldMap = {
            'Ramię': 'arm',
            'Przedramię': 'forearm',
            'Klatka': 'chest',
            'Talia': 'waist',
            'Biodra': 'hips',
            'Udo': 'thigh',
            'Łydka': 'calf'
        };
        return colorMapping[fieldMap[selectedPeriod]] || '#6366f1';
    };

    if (loading) {
        return (
                <div className="dashboard-layout">
                    <Menu />
                    <main className="measurements-main">
                        <div className="loading-container">
                            <p>Ładowanie pomiarów...</p>
                        </div>
                    </main>
                </div>
        );
    }

    return (
            <div className="dashboard-layout">
                <Menu />

                <main className="measurements-main">
                    <div className="measurements-header">
                        <div>
                            <h1>Pomiary ciała</h1>
                            <p>Śledź swoje postępy obwodów w czasie</p>
                        </div>
                        <button
                                className="add-measurement-btn"
                                onClick={() => setIsModalOpen(true)}
                        >
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                            Dodaj pomiar
                        </button>
                    </div>

                    {error && (
                            <div className="error-banner">
                                <p>{error}</p>
                            </div>
                    )}

                    {measurements.length === 0 ? (
                            <div className="empty-state">
                                <p>Nie masz jeszcze żadnych pomiarów. Dodaj swój pierwszy pomiar!</p>
                            </div>
                    ) : (
                            <div className="measurements-content">
                                <section className="chart-section">
                                    <div className="chart-header">
                                        <div className="chart-info">
                                            <div className="date-range">
                                                <span className="date-label">Obecny pomiar:</span>
                                                <span className="date-value">{dateRange.start}</span>
                                            </div>
                                            <div className="date-range">
                                                <span className="date-label">Najstarszy pomiar:</span>
                                                <span className="date-value">{dateRange.end}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="history-section">
                                        <h2>Historia pomiarów</h2>
                                        <div className="period-tabs">
                                            {periods.map(period => (
                                                    <button
                                                            key={period}
                                                            className={`period-tab ${selectedPeriod === period ? 'active' : ''}`}
                                                            onClick={() => setSelectedPeriod(period)}
                                                    >
                                                        {period}
                                                    </button>
                                            ))}
                                        </div>

                                        {chartData.length > 0 ? (
                                                <div className="chart-container">
                                                    <ResponsiveContainer width="100%" height={300}>
                                                        <LineChart data={chartData}>
                                                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                                            <XAxis
                                                                    dataKey="date"
                                                                    stroke="#9ca3af"
                                                                    style={{ fontSize: '0.75rem' }}
                                                            />
                                                            <YAxis
                                                                    stroke="#9ca3af"
                                                                    style={{ fontSize: '0.75rem' }}
                                                                    domain={['dataMin - 5', 'dataMax + 5']}
                                                            />
                                                            <Tooltip />

                                                            {selectedPeriod === 'Wszystkie' ? (
                                                                    // Renderuj wszystkie linie dla "Wszystkie"
                                                                    <>
                                                                        <Line
                                                                                type="monotone"
                                                                                dataKey="arm"
                                                                                stroke={colorMapping.arm}
                                                                                strokeWidth={2}
                                                                                dot={{ fill: colorMapping.arm, r: 3 }}
                                                                                name="Ramię"
                                                                        />
                                                                        <Line
                                                                                type="monotone"
                                                                                dataKey="forearm"
                                                                                stroke={colorMapping.forearm}
                                                                                strokeWidth={2}
                                                                                dot={{ fill: colorMapping.forearm, r: 3 }}
                                                                                name="Przedramię"
                                                                        />
                                                                        <Line
                                                                                type="monotone"
                                                                                dataKey="chest"
                                                                                stroke={colorMapping.chest}
                                                                                strokeWidth={2}
                                                                                dot={{ fill: colorMapping.chest, r: 3 }}
                                                                                name="Klatka"
                                                                        />
                                                                        <Line
                                                                                type="monotone"
                                                                                dataKey="waist"
                                                                                stroke={colorMapping.waist}
                                                                                strokeWidth={2}
                                                                                dot={{ fill: colorMapping.waist, r: 3 }}
                                                                                name="Talia"
                                                                        />
                                                                        <Line
                                                                                type="monotone"
                                                                                dataKey="hips"
                                                                                stroke={colorMapping.hips}
                                                                                strokeWidth={2}
                                                                                dot={{ fill: colorMapping.hips, r: 3 }}
                                                                                name="Biodra"
                                                                        />
                                                                        <Line
                                                                                type="monotone"
                                                                                dataKey="thigh"
                                                                                stroke={colorMapping.thigh}
                                                                                strokeWidth={2}
                                                                                dot={{ fill: colorMapping.thigh, r: 3 }}
                                                                                name="Udo"
                                                                        />
                                                                        <Line
                                                                                type="monotone"
                                                                                dataKey="calf"
                                                                                stroke={colorMapping.calf}
                                                                                strokeWidth={2}
                                                                                dot={{ fill: colorMapping.calf, r: 3 }}
                                                                                name="Łydka"
                                                                        />
                                                                    </>
                                                            ) : (
                                                                    // Pojedyncza linia dla wybranego pomiaru
                                                                    <Line
                                                                            type="monotone"
                                                                            dataKey="value"
                                                                            stroke={getLineColor()}
                                                                            strokeWidth={2}
                                                                            dot={{ fill: getLineColor(), r: 4 }}
                                                                    />
                                                            )}
                                                        </LineChart>
                                                    </ResponsiveContainer>
                                                </div>
                                        ) : (
                                                <div className="no-chart-data">
                                                    <p>Brak danych do wyświetlenia dla wybranego okresu</p>
                                                </div>
                                        )}
                                    </div>
                                </section>

                                <section className="current-measurements-section">
                                    <h2>Aktualne obwody</h2>
                                    <div className="measurements-list">
                                        {currentMeasurements.map(measurement => (
                                                <div key={measurement.id} className="measurement-item">
                                                    <div className="measurement-info">
                                                        <div
                                                                className="measurement-dot"
                                                                style={{ background: measurement.color }}
                                                        />
                                                        <div className="measurement-details">
                                                            <h4>{measurement.name}</h4>
                                                            <p>{measurement.label}</p>
                                                        </div>
                                                    </div>
                                                    <div className="measurement-values">
                                                        <span className="measurement-value">{measurement.value} cm</span>
                                                        {measurement.change !== 0 && (
                                                                <span className={`measurement-change ${measurement.change > 0 ? 'positive' : measurement.change < 0 ? 'negative' : 'neutral'}`}>
                                                    {measurement.change > 0 ? '+' : ''}{measurement.change} cm
                                                </span>
                                                        )}
                                                    </div>
                                                </div>
                                        ))}
                                    </div>
                                </section>
                            </div>
                    )}
                </main>

                <AddMeasurementModal
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        onSubmit={handleAddMeasurement}
                />
            </div>
    );
};

export default Measurements;