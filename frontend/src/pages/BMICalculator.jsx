import React, { useState } from 'react';
import { FaCalculator, FaWeight, FaRulerVertical, FaRedo } from 'react-icons/fa';

const BMICalculator = () => {
    const [weight, setWeight] = useState('');
    const [height, setHeight] = useState('');
    const [bmi, setBmi] = useState(null);
    const [category, setCategory] = useState({ label: '', color: '' });

    const calculateBMI = (e) => {
        e.preventDefault();
        if (weight && height) {
            const heightInMeters = height / 100;
            const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
            setBmi(bmiValue);
            determineCategory(bmiValue);
        }
    };

    const determineCategory = (bmi) => {
        let label = '';
        let color = '';

        if (bmi < 18.5) {
            label = 'Underweight';
            color = 'text-blue-500';
        } else if (bmi >= 18.5 && bmi < 24.9) {
            label = 'Normal Weight';
            color = 'text-green-500';
        } else if (bmi >= 25 && bmi < 29.9) {
            label = 'Overweight';
            color = 'text-yellow-500';
        } else {
            label = 'Obese';
            color = 'text-red-500';
        }
        setCategory({ label, color });
    };

    const resetCalculator = () => {
        setWeight('');
        setHeight('');
        setBmi(null);
        setCategory({ label: '', color: '' });
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">BMI Calculator</h1>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Calculator Form */}
                <div className="bg-white rounded-2xl shadow-lg p-8 border border-blue-100">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-blue-100 p-3 rounded-xl">
                            <FaCalculator className="text-blue-600 text-xl" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-800">Calculate Your BMI</h2>
                    </div>

                    <form onSubmit={calculateBMI} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                            <div className="relative">
                                <FaWeight className="absolute left-3 top-3.5 text-gray-400" />
                                <input
                                    type="number"
                                    value={weight}
                                    onChange={(e) => setWeight(e.target.value)}
                                    placeholder="e.g. 70"
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
                            <div className="relative">
                                <FaRulerVertical className="absolute left-3 top-3.5 text-gray-400" />
                                <input
                                    type="number"
                                    value={height}
                                    onChange={(e) => setHeight(e.target.value)}
                                    placeholder="e.g. 175"
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all"
                                    required
                                />
                            </div>
                        </div>

                        <div className="flex gap-4 pt-2">
                            <button
                                type="submit"
                                className="flex-1 bg-primary text-white py-3 rounded-xl font-semibold hover:bg-primaryDark transition-colors shadow-md"
                            >
                                Calculate
                            </button>
                            <button
                                type="button"
                                onClick={resetCalculator}
                                className="px-4 py-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-colors"
                            >
                                <FaRedo />
                            </button>
                        </div>
                    </form>
                </div>

                {/* Result Section */}
                <div className="bg-white rounded-2xl shadow-lg p-8 border border-blue-100 flex flex-col items-center justify-center text-center relative overflow-hidden">
                    {!bmi ? (
                        <div className="text-gray-400">
                            <FaCalculator className="text-6xl mx-auto mb-4 opacity-20" />
                            <p className="text-lg">Enter your details to see your result</p>
                        </div>
                    ) : (
                        <div className="w-full animate-fade-in">
                            <p className="text-gray-500 font-medium uppercase tracking-wide mb-2">Your BMI Score</p>
                            <div className="relative inline-block mb-6">
                                <span className={`text-6xl font-bold ${category.color}`}>
                                    {bmi}
                                </span>
                            </div>

                            <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold bg-gray-100 mb-8 ${category.color}`}>
                                {category.label}
                            </div>

                            {/* Simple Visual Scale */}
                            <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden flex mb-2">
                                <div className="h-full bg-blue-300 w-1/4"></div>
                                <div className="h-full bg-green-400 w-1/4"></div>
                                <div className="h-full bg-yellow-400 w-1/4"></div>
                                <div className="h-full bg-red-400 w-1/4"></div>
                            </div>
                            <div className="flex justify-between text-xs text-gray-400">
                                <span>Underweight</span>
                                <span>Normal</span>
                                <span>Overweight</span>
                                <span>Obese</span>
                            </div>

                            {/* Marker */}
                            <div className="relative w-full h-0">
                                <div
                                    className="absolute -top-6 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-gray-800 transform -translate-x-1/2 transition-all duration-500"
                                    style={{
                                        left: `${Math.min(Math.max((bmi / 40) * 100, 5), 95)}%`
                                    }}
                                >
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Info Section */}
            <div className="max-w-4xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                    <h3 className="font-bold text-blue-900 mb-2">Healthy Weight</h3>
                    <p className="text-sm text-blue-700">BMI 18.5 - 24.9</p>
                    <p className="text-xs text-blue-600 mt-2">Maintain a balanced diet and regular exercise.</p>
                </div>
                <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100">
                    <h3 className="font-bold text-yellow-900 mb-2">Overweight</h3>
                    <p className="text-sm text-yellow-700">BMI 25.0 - 29.9</p>
                    <p className="text-xs text-yellow-600 mt-2">Consider consulting a nutritionist for advice.</p>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                    <h3 className="font-bold text-red-900 mb-2">Obesity</h3>
                    <p className="text-sm text-red-700">BMI 30.0 and above</p>
                    <p className="text-xs text-red-600 mt-2">Please see a doctor for a health check-up.</p>
                </div>
            </div>
        </div>
    );
};

export default BMICalculator;
