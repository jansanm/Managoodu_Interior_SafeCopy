import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';


const CalendarInterface = ({ selectedType, selectedSlot, onSlotSelect }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedFormat, setSelectedFormat] = useState('in-home');

  const consultationFormats = [
    {
      id: 'in-home',
      title: 'In-Home Visit',
      description: 'Designer visits your space for hands-on assessment',
      icon: 'Home',
      duration: selectedType?.duration || '90 minutes',
      recommended: true
    },
    {
      id: 'virtual',
      title: 'Virtual Consultation',
      description: 'Video call with screen sharing and digital tools',
      icon: 'Video',
      duration: selectedType?.duration || '90 minutes'
    },
    {
      id: 'showroom',
      title: 'Showroom Visit',
      description: 'Meet at our design studio with material samples',
      icon: 'Building2',
      duration: selectedType?.duration || '90 minutes'
    }
  ];

  // Generate available time slots for the next 14 days
  const generateTimeSlots = () => {
    const slots = [];
    const today = new Date();
    
    for (let day = 1; day <= 14; day++) {
      const date = new Date(today);
      date.setDate(today.getDate() + day);
      
      // Skip weekends for business hours
      if (date.getDay() === 0 || date.getDay() === 6) continue;
      
      const daySlots = [
        { time: '09:00', available: Math.random() > 0.3 },
        { time: '10:30', available: Math.random() > 0.3 },
        { time: '12:00', available: Math.random() > 0.3 },
        { time: '14:00', available: Math.random() > 0.3 },
        { time: '15:30', available: Math.random() > 0.3 },
        { time: '17:00', available: Math.random() > 0.3 }
      ];
      
      slots.push({
        date: date,
        dateString: date.toISOString().split('T')[0],
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNumber: date.getDate(),
        monthName: date.toLocaleDateString('en-US', { month: 'short' }),
        slots: daySlots
      });
    }
    
    return slots;
  };

  const [availableSlots] = useState(generateTimeSlots());
  const [selectedDate, setSelectedDate] = useState(null);

  const handleSlotSelection = (date, time) => {
    const slot = {
      date: date.dateString,
      time: time,
      format: selectedFormat,
      formatDetails: consultationFormats.find(f => f.id === selectedFormat)
    };
    onSlotSelect(slot);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="font-playfair text-3xl font-semibold text-primary mb-4">
          Schedule Your Consultation
        </h2>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          Choose your preferred consultation format and select an available time slot. All times are displayed in your local timezone.
        </p>
      </div>

      {/* Consultation Format Selection */}
      <div className="space-y-4">
        <h3 className="font-playfair text-xl font-semibold text-primary">
          Consultation Format
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {consultationFormats.map((format) => (
            <div
              key={format.id}
              onClick={() => setSelectedFormat(format.id)}
              className={`relative p-4 rounded-xl cursor-pointer transition-all duration-200 ${
                selectedFormat === format.id
                  ? 'bg-accent/10 border-2 border-accent' :'bg-card border border-border hover:border-accent/50'
              }`}
            >
              {format.recommended && (
                <div className="absolute -top-2 left-4">
                  <span className="bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-medium">
                    Recommended
                  </span>
                </div>
              )}
              
              <div className="flex items-start space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  selectedFormat === format.id ? 'bg-accent text-accent-foreground' : 'bg-muted/20'
                }`}>
                  <Icon name={format.icon} size={20} />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-primary mb-1">{format.title}</h4>
                  <p className="text-sm text-muted mb-2">{format.description}</p>
                  <div className="flex items-center space-x-2 text-xs text-muted">
                    <Icon name="Clock" size={14} />
                    <span>{format.duration}</span>
                  </div>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedFormat === format.id
                    ? 'border-accent bg-accent' :'border-muted'
                }`}>
                  {selectedFormat === format.id && (
                    <Icon name="Check" size={12} color="var(--color-accent-foreground)" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="space-y-4">
        <h3 className="font-playfair text-xl font-semibold text-primary">
          Available Time Slots
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {availableSlots.map((day) => (
            <div key={day.dateString} className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="font-medium text-primary">
                    {day.dayName}, {day.monthName} {day.dayNumber}
                  </div>
                  <div className="text-sm text-muted">
                    {day.slots.filter(slot => slot.available).length} slots available
                  </div>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <span className="font-semibold text-accent">{day.dayNumber}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {day.slots.map((slot, index) => (
                  <button
                    key={index}
                    onClick={() => slot.available && handleSlotSelection(day, slot.time)}
                    disabled={!slot.available}
                    className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                      selectedSlot?.date === day.dateString && selectedSlot?.time === slot.time
                        ? 'bg-accent text-accent-foreground shadow-md'
                        : slot.available
                        ? 'bg-muted/10 text-primary hover:bg-accent/10 hover:text-accent' :'bg-muted/5 text-muted/50 cursor-not-allowed'
                    }`}
                  >
                    {slot.time}
                    {!slot.available && (
                      <div className="text-xs mt-1">Booked</div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedSlot && (
        <div className="bg-accent/5 border border-accent/20 rounded-xl p-6">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
              <Icon name="Calendar" size={20} color="var(--color-accent-foreground)" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-primary mb-2">Selected Appointment</h4>
              <div className="space-y-1 text-sm text-muted">
                <div className="flex items-center space-x-2">
                  <Icon name="Calendar" size={16} />
                  <span>{new Date(selectedSlot.date).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={16} />
                  <span>{selectedSlot.time} ({selectedSlot.formatDetails?.duration})</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name={selectedSlot.formatDetails?.icon} size={16} />
                  <span>{selectedSlot.formatDetails?.title}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarInterface;