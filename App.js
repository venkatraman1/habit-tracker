import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Award, Target } from 'lucide-react';

const HabitTracker = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('day'); // 'day' or 'month'
  const [habits, setHabits] = useState({
    wakeup: { name: 'Wake Up Early', icon: '🌅', points: 1 },
    exercise: { name: 'Exercise', icon: '💪', points: 1 },
    upskill: { name: 'Upskill', icon: '📚', points: 1 },
    focus: { name: 'Focus', icon: '🎯', points: 1 },
    english: { name: 'English', icon: '🗣️', points: 1 },
    meditation: { name: 'Meditation', icon: '🧘', points: 1 }
  });
  
  const [completedHabits, setCompletedHabits] = useState({});

  const formatDateKey = (date) => {
    return date.toISOString().split('T')[0];
  };

  const toggleHabit = (habitKey) => {
    const dateKey = formatDateKey(currentDate);
    setCompletedHabits(prev => ({
      ...prev,
      [dateKey]: {
        ...prev[dateKey],
        [habitKey]: !prev[dateKey]?.[habitKey]
      }
    }));
  };

  const getDayScore = (date) => {
    const dateKey = formatDateKey(date);
    const dayHabits = completedHabits[dateKey] || {};
    return Object.keys(habits).reduce((score, habitKey) => {
      return score + (dayHabits[habitKey] ? habits[habitKey].points : 0);
    }, 0);
  };

  const getMaxScore = () => {
    return Object.values(habits).reduce((sum, habit) => sum + habit.points, 0);
  };

  const navigateDate = (direction) => {
    const newDate = new Date(currentDate);
    if (view === 'day') {
      newDate.setDate(currentDate.getDate() + direction);
    } else {
      newDate.setMonth(currentDate.getMonth() + direction);
    }
    setCurrentDate(newDate);
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days = [];
    
    // Add empty cells for days before month starts
    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= lastDay.getDate(); day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getScoreColor = (score, maxScore) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 80) return 'bg-gray-900 text-white';
    if (percentage >= 60) return 'bg-gray-700 text-white';
    if (percentage >= 40) return 'bg-gray-500 text-white';
    if (percentage >= 20) return 'bg-gray-300 text-gray-900';
    return 'bg-gray-100 text-gray-600';
  };

  const today = new Date();
  const isToday = (date) => {
    return date.toDateString() === today.toDateString();
  };

  const currentDateKey = formatDateKey(currentDate);
  const currentDayHabits = completedHabits[currentDateKey] || {};
  const currentScore = getDayScore(currentDate);
  const maxScore = getMaxScore();

  return (
    <div className="min-h-screen bg-white text-gray-900 font-mono">
      <div className="max-w-md mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-2">HABIT TRACKER</h1>
          <div className="flex items-center justify-center gap-4 mb-4">
            <button
              onClick={() => setView(view === 'day' ? 'month' : 'day')}
              className="flex items-center gap-2 px-3 py-1 border border-gray-900 hover:bg-gray-900 hover:text-white transition-colors"
            >
              {view === 'day' ? <Calendar size={16} /> : <Target size={16} />}
              {view === 'day' ? 'Month View' : 'Day View'}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigateDate(-1)}
            className="p-2 hover:bg-gray-100 rounded"
          >
            <ChevronLeft size={20} />
          </button>
          
          <div className="text-center">
            <div className="font-bold text-lg">
              {view === 'day' 
                ? currentDate.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    month: 'short', 
                    day: 'numeric' 
                  })
                : currentDate.toLocaleDateString('en-US', { 
                    month: 'long', 
                    year: 'numeric' 
                  })
              }
            </div>
            {view === 'day' && (
              <div className="text-sm text-gray-600 mt-1">
                Score: {currentScore}/{maxScore}
              </div>
            )}
          </div>
          
          <button
            onClick={() => navigateDate(1)}
            className="p-2 hover:bg-gray-100 rounded"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Day View */}
        {view === 'day' && (
          <div className="space-y-3">
            {Object.entries(habits).map(([key, habit]) => {
              const isCompleted = currentDayHabits[key] || false;
              return (
                <div
                  key={key}
                  onClick={() => toggleHabit(key)}
                  className={`
                    flex items-center justify-between p-4 border-2 cursor-pointer transition-all
                    ${isCompleted 
                      ? 'bg-gray-900 text-white border-gray-900' 
                      : 'bg-white text-gray-900 border-gray-300 hover:border-gray-900'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{habit.icon}</span>
                    <span className="font-medium">{habit.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="font-bold">+{habit.points}</div>
                    <div className={`
                      w-6 h-6 border-2 flex items-center justify-center
                      ${isCompleted 
                        ? 'border-white bg-white text-gray-900' 
                        : 'border-gray-900'
                      }
                    `}>
                      {isCompleted && '✓'}
                    </div>
                  </div>
                </div>
              );
            })}
            
            {/* Daily Score Summary */}
            <div className="mt-6 p-4 bg-gray-100 border border-gray-300">
              <div className="flex items-center justify-between">
                <span className="font-bold">Today's Progress</span>
                <span className="flex items-center gap-2">
                  <Award size={16} />
                  {currentScore}/{maxScore}
                </span>
              </div>
              <div className="w-full bg-gray-300 h-2 mt-2">
                <div 
                  className="bg-gray-900 h-2 transition-all"
                  style={{ width: `${(currentScore / maxScore) * 100}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Month View */}
        {view === 'month' && (
          <div>
            <div className="grid grid-cols-7 gap-1 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-xs font-bold p-2 text-gray-600">
                  {day}
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 gap-1">
              {getDaysInMonth(currentDate).map((day, index) => {
                if (!day) {
                  return <div key={index} className="aspect-square" />;
                }
                
                const dayScore = getDayScore(day);
                const scoreClass = getScoreColor(dayScore, maxScore);
                const isTodayDay = isToday(day);
                
                return (
                  <div
                    key={day.getDate()}
                    onClick={() => {
                      setCurrentDate(day);
                      setView('day');
                    }}
                    className={`
                      aspect-square flex flex-col items-center justify-center cursor-pointer border transition-all text-xs
                      ${scoreClass}
                      ${isTodayDay ? 'border-2 border-gray-900' : 'border-gray-300'}
                      hover:scale-105
                    `}
                  >
                    <div className="font-bold">{day.getDate()}</div>
                    <div className="text-xs">{dayScore}pts</div>
                  </div>
                );
              })}
            </div>
            
            {/* Month Stats */}
            <div className="mt-6 p-4 bg-gray-100 border border-gray-300">
              {/* Habit Completion Percentages */}
              <div className="font-bold text-sm mb-3 text-center">Habit Completion Statistics</div>
              <div className="space-y-3">
                {Object.entries(habits).map(([key, habit]) => {
                  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
                  const completedDays = getDaysInMonth(currentDate).filter(day => {
                    if (!day) return false;
                    const dateKey = formatDateKey(day);
                    return completedHabits[dateKey]?.[key];
                  });
                  const percentage = Math.round((completedDays.length / daysInMonth) * 100);
                  
                  return (
                    <div key={key} className="space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="flex items-center gap-1">
                          <span>{habit.icon}</span>
                          <span>{habit.name}</span>
                        </span>
                        <span className="font-bold">{percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-300 h-1.5">
                        <div 
                          className="bg-gray-900 h-1.5 transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}



        {/* Footer */}
        <div className="mt-8 text-center text-xs text-gray-500">
          Click habits to complete • Switch views to track progress
        </div>
      </div>
    </div>
  );
};

export default HabitTracker;