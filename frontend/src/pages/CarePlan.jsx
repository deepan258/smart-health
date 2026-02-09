const CarePlan = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Your Care Plan</h1>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center max-w-2xl mx-auto">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                    💊
                </div>
                <h2 className="text-xl font-bold text-gray-900">Weekly Regimen</h2>
                <p className="text-gray-500 mt-2 mb-6">Your personalized health plan is up to date.</p>

                <div className="space-y-4 text-left">
                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between hover:bg-white hover:shadow-sm transition-all">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg">☀️</div>
                            <div>
                                <p className="font-semibold text-gray-800">Daily Vitamin D</p>
                                <p className="text-sm text-gray-500">1 tablet with breakfast</p>
                            </div>
                        </div>
                        <input type="checkbox" className="w-5 h-5 text-primary rounded focus:ring-primary" defaultChecked />
                    </div>

                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between hover:bg-white hover:shadow-sm transition-all">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-green-100 text-green-600 rounded-lg">🚶</div>
                            <div>
                                <p className="font-semibold text-gray-800">30 min Walk</p>
                                <p className="text-sm text-gray-500">Evening, post-dinner</p>
                            </div>
                        </div>
                        <input type="checkbox" className="w-5 h-5 text-primary rounded focus:ring-primary" />
                    </div>

                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between hover:bg-white hover:shadow-sm transition-all">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">💧</div>
                            <div>
                                <p className="font-semibold text-gray-800">Hydration Goal</p>
                                <p className="text-sm text-gray-500">Drink 8 glasses of water</p>
                            </div>
                        </div>
                        <input type="checkbox" className="w-5 h-5 text-primary rounded focus:ring-primary" />
                    </div>

                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between hover:bg-white hover:shadow-sm transition-all">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">🧘</div>
                            <div>
                                <p className="font-semibold text-gray-800">Mindfulness</p>
                                <p className="text-sm text-gray-500">10 mins meditation before sleep</p>
                            </div>
                        </div>
                        <input type="checkbox" className="w-5 h-5 text-primary rounded focus:ring-primary" />
                    </div>

                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between hover:bg-white hover:shadow-sm transition-all">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-red-100 text-red-600 rounded-lg">🍎</div>
                            <div>
                                <p className="font-semibold text-gray-800">Balanced Meal</p>
                                <p className="text-sm text-gray-500">Include greens in lunch</p>
                            </div>
                        </div>
                        <input type="checkbox" className="w-5 h-5 text-primary rounded focus:ring-primary" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CarePlan;

