import React, { useState } from 'react';
import SlotBooking from './SlotBooking';

const TicketTypePopup = ({ event, onClose }) => {
  const [selectedTicketType, setSelectedTicketType] = useState(null);
  const [showSlotBooking, setShowSlotBooking] = useState(false);

  const ticketTypes = [
    { id: 1, type: 'General', price: event.price, description: 'Standard entry with basic amenities' },
    { id: 2, type: 'VIP', price: '₹2,999', description: 'Priority access, premium goodies, and special zone' },
    { id: 3, type: 'Early Bird', price: '₹1,199', description: 'Limited time discounted price' },
    { id: 4, type: 'Group (5+ participants)', price: '₹999 each', description: 'Special rate for group registrations' }
  ];

  const handleProceedToSlots = () => {
    if (selectedTicketType) {
      setShowSlotBooking(true);
    }
  };

  if (showSlotBooking) {
    return <SlotBooking event={event} ticketType={selectedTicketType} onBack={() => setShowSlotBooking(false)} />;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 text-white p-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Select Ticket Type</h2>
            <button onClick={onClose} className="text-white text-2xl">×</button>
          </div>
          <p className="text-blue-100 mt-2">{event.title}</p>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <div className="space-y-4">
            {ticketTypes.map((ticket) => (
              <div
                key={ticket.id}
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                  selectedTicketType?.id === ticket.id
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedTicketType(ticket)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg">{ticket.type}</h3>
                    <p className="text-gray-600 text-sm mt-1">{ticket.description}</p>
                  </div>
                  <span className="font-bold text-blue-600">{ticket.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-6">
          <div className="flex justify-between items-center">
            <button
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleProceedToSlots}
              disabled={!selectedTicketType}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Proceed to Slot Selection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketTypePopup;