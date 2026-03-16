import React, { useState } from 'react';
import Payment from './Payment';

const RegistrationForms = ({ event, ticketType, slotCount, onBack }) => {
  const [currentForm, setCurrentForm] = useState(0);
  const [showPayment, setShowPayment] = useState(false);
  const [formsData, setFormsData] = useState(Array(slotCount).fill().map(() => ({})));

  const updateFormData = (index, data) => {
    const newFormsData = [...formsData];
    newFormsData[index] = { ...newFormsData[index], ...data };
    setFormsData(newFormsData);
  };

  const handleNext = () => {
    if (currentForm < slotCount - 1) {
      setCurrentForm(currentForm + 1);
    } else {
      setShowPayment(true);
    }
  };

  const handlePrevious = () => {
    if (currentForm > 0) {
      setCurrentForm(currentForm - 1);
    }
  };

  if (showPayment) {
    return <Payment event={event} ticketType={ticketType} formsData={formsData} onBack={() => setShowPayment(false)} />;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 text-white p-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Participant Registration ({currentForm + 1}/{slotCount})</h2>
              <p className="text-blue-100">{event.title} - {ticketType.type}</p>
            </div>
            <button onClick={onBack} className="text-white text-2xl">×</button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-gray-100 px-6 py-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Participant {currentForm + 1}</span>
            <div className="w-32 bg-gray-300 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full" 
                style={{ width: `${((currentForm + 1) / slotCount) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6 overflow-y-auto max-h-[50vh]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                value={formsData[currentForm]?.name || ''}
                onChange={(e) => updateFormData(currentForm, { name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                value={formsData[currentForm]?.email || ''}
                onChange={(e) => updateFormData(currentForm, { email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <input
                type="tel"
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                value={formsData[currentForm]?.phone || ''}
                onChange={(e) => updateFormData(currentForm, { phone: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
              <input
                type="number"
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                value={formsData[currentForm]?.age || ''}
                onChange={(e) => updateFormData(currentForm, { age: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Contact</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                value={formsData[currentForm]?.emergencyContact || ''}
                onChange={(e) => updateFormData(currentForm, { emergencyContact: e.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Medical Conditions (if any)</label>
              <textarea
                className="w-full border border-gray-300 rounded-lg px-4 py-2"
                rows="3"
                value={formsData[currentForm]?.medicalConditions || ''}
                onChange={(e) => updateFormData(currentForm, { medicalConditions: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-6">
          <div className="flex justify-between items-center">
            <button
              onClick={currentForm === 0 ? onBack : handlePrevious}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              {currentForm === 0 ? 'Back to Slots' : 'Previous'}
            </button>
            <button
              onClick={handleNext}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium"
            >
              {currentForm === slotCount - 1 ? 'Proceed to Payment' : 'Next Participant'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForms;