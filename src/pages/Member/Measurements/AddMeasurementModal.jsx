import React, { useState } from 'react';
import './AddMeasurementModal.css';

const AddMeasurementModal = ({ isOpen, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0], // Dzisiejsza data
        calf: '',
        thigh: '',
        hips: '',
        waist: '',
        chest: '',
        arm: '',
        forearm: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fieldLabels = {
        calf: 'Łydka',
        thigh: 'Udo',
        hips: 'Biodra',
        waist: 'Talia',
        chest: 'Klatka',
        arm: 'Ramię',
        forearm: 'Przedramię'
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Usuń błąd dla tego pola
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        // Walidacja: przynajmniej jedno pole pomiarowe musi być wypełnione
        const measurementFields = ['calf', 'thigh', 'hips', 'waist', 'chest', 'arm', 'forearm'];
        const hasAnyMeasurement = measurementFields.some(field => formData[field] !== '');

        if (!hasAnyMeasurement) {
            newErrors.general = 'Wypełnij przynajmniej jedno pole pomiarowe';
        }

        // Walidacja wartości liczbowych
        measurementFields.forEach(field => {
            if (formData[field] !== '') {
                const value = parseFloat(formData[field]);
                if (isNaN(value) || value <= 0) {
                    newErrors[field] = 'Wartość musi być liczbą większą od 0';
                } else if (value > 300) {
                    newErrors[field] = 'Wartość jest zbyt duża';
                }
            }
        });

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            // Konwersja pustych stringów na null i stringów na liczby
            const payload = {
                date: formData.date || undefined,
                calf: formData.calf ? parseFloat(formData.calf) : null,
                thigh: formData.thigh ? parseFloat(formData.thigh) : null,
                hips: formData.hips ? parseFloat(formData.hips) : null,
                waist: formData.waist ? parseFloat(formData.waist) : null,
                chest: formData.chest ? parseFloat(formData.chest) : null,
                arm: formData.arm ? parseFloat(formData.arm) : null,
                forearm: formData.forearm ? parseFloat(formData.forearm) : null
            };

            await onSubmit(payload);

            // Reset formularza po sukcesie
            setFormData({
                date: new Date().toISOString().split('T')[0],
                calf: '',
                thigh: '',
                hips: '',
                waist: '',
                chest: '',
                arm: '',
                forearm: ''
            });
            setErrors({});
        } catch (error) {
            setErrors({ general: error.message || 'Wystąpił błąd podczas dodawania pomiaru' });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleClose = () => {
        setFormData({
            date: new Date().toISOString().split('T')[0],
            calf: '',
            thigh: '',
            hips: '',
            waist: '',
            chest: '',
            arm: '',
            forearm: ''
        });
        setErrors({});
        onClose();
    };

    if (!isOpen) return null;

    return (
            <div className="modal-overlay" onClick={handleClose}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <div className="modal-header">
                        <h2>Dodaj pomiar</h2>
                        <button className="modal-close-btn" onClick={handleClose}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="modal-form">
                        {errors.general && (
                                <div className="error-banner">
                                    <p>{errors.general}</p>
                                </div>
                        )}

                        <div className="form-group">
                            <label htmlFor="date">Data pomiaru</label>
                            <input
                                    type="date"
                                    id="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    max={new Date().toISOString().split('T')[0]}
                            />
                        </div>

                        <div className="measurements-grid-form">
                            {Object.entries(fieldLabels).map(([field, label]) => (
                                    <div key={field} className="form-group">
                                        <label htmlFor={field}>{label} (cm)</label>
                                        <input
                                                type="number"
                                                id={field}
                                                name={field}
                                                value={formData[field]}
                                                onChange={handleChange}
                                                placeholder="0.0"
                                                step="0.1"
                                                min="0"
                                                max="300"
                                                className={errors[field] ? 'error' : ''}
                                        />
                                        {errors[field] && (
                                                <span className="field-error">{errors[field]}</span>
                                        )}
                                    </div>
                            ))}
                        </div>

                        <div className="modal-actions">
                            <button type="button" className="btn-secondary" onClick={handleClose}>
                                Anuluj
                            </button>
                            <button type="submit" className="btn-primary" disabled={isSubmitting}>
                                {isSubmitting ? 'Dodawanie...' : 'Dodaj pomiar'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
    );
};

export default AddMeasurementModal;