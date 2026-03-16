import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const athletesData = [
  {
    id: 1,
    name: 'Patrick Kipngeno',
    gender: 'Male',
    age: 29,
    city: 'Nairobi',
    state: 'Nairobi County',
    country: 'Kenya',
    team: 'Kenya Elite',
    image: '/trunet-profile.png',
  },
  {
    id: 2,
    name: 'Courtney Dauwalter',
    gender: 'Female',
    age: 32,
    city: 'Denver',
    state: 'Colorado',
    country: 'USA',
    team: 'Team Ultra',
    image: '/trunet-profile.png',
  },
  {
    id: 3,
    name: 'Elhousine Elazzaoui',
    gender: 'Male',
    age: 31,
    city: 'Casablanca',
    state: 'Grand Casablanca',
    country: 'Morocco',
    team: 'Atlas Runners',
    image: '/trunet-profile.png',
  },
  {
    id: 4,
    name: 'Sneha Iyer',
    gender: 'Female',
    age: 28,
    city: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    team: 'RunMates',
    image: '/trunet-profile.png',
  },
  {
    id: 5,
    name: 'Aditya Ghule',
    gender: 'Male',
    age: 25,
    city: 'Pune',
    state: 'Maharashtra',
    country: 'India',
    team: 'MahaRunners',
    image: '/trunet-profile.png',
  },
  {
    id: 6,
    name: 'Katie Schide',
    gender: 'Female',
    age: 30,
    city: 'Geneva',
    state: 'Vaud',
    country: 'Switzerland',
    team: 'Alpine Striders',
    image: '/trunet-profile.png',
  },
  {
    id: 7,
    name: 'Rahul Mehta',
    gender: 'Male',
    age: 27,
    city: 'Delhi',
    state: 'Delhi',
    country: 'India',
    team: 'Run India',
    image: '/trunet-profile.png',
  },
  {
    id: 8,
    name: 'Pranjal Ghuge',
    gender: 'Female',
    age: 26,
    city: 'Nagpur',
    state: 'Maharashtra',
    country: 'India',
    team: 'Orange City Runners',
    image: '/trunet-profile.png',
  },
  {
    id: 9,
    name: 'Omkar Patil',
    gender: 'Male',
    age: 28,
    city: 'Kolhapur',
    state: 'Maharashtra',
    country: 'India',
    team: 'Western Trailblazers',
    image: '/trunet-profile.png',
  },
  {
    id: 10,
    name: 'Patrick Kipngeno',
    gender: 'Male',
    age: 29,
    city: 'Nairobi',
    state: 'Nairobi County',
    country: 'Kenya',
    team: 'Kenya Elite',
    image: '/trunet-profile.png',
  },
  {
    id: 11,
    name: 'Courtney Dauwalter',
    gender: 'Female',
    age: 32,
    city: 'Denver',
    state: 'Colorado',
    country: 'USA',
    team: 'Team Ultra',
    image: '/trunet-profile.png',
  },
  {
    id: 12,
    name: 'Elhousine Elazzaoui',
    gender: 'Male',
    age: 31,
    city: 'Casablanca',
    state: 'Grand Casablanca',
    country: 'Morocco',
    team: 'Atlas Runners',
    image: '/trunet-profile.png',
  },
  {
    id: 13,
    name: 'Sneha Iyer',
    gender: 'Female',
    age: 28,
    city: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    team: 'RunMates',
    image: '/trunet-profile.png',
  },
  {
    id: 14,
    name: 'Aditya Ghule',
    gender: 'Male',
    age: 25,
    city: 'Pune',
    state: 'Maharashtra',
    country: 'India',
    team: 'MahaRunners',
    image: '/trunet-profile.png',
  },
  {
    id: 15,
    name: 'Katie Schide',
    gender: 'Female',
    age: 30,
    city: 'Geneva',
    state: 'Vaud',
    country: 'Switzerland',
    team: 'Alpine Striders',
    image: '/trunet-profile.png',
  },
  {
    id: 16,
    name: 'Rahul Mehta',
    gender: 'Male',
    age: 27,
    city: 'Delhi',
    state: 'Delhi',
    country: 'India',
    team: 'Run India',
    image: '/trunet-profile.png',
  },
  {
    id: 17,
    name: 'Pranjal Ghuge',
    gender: 'Female',
    age: 26,
    city: 'Nagpur',
    state: 'Maharashtra',
    country: 'India',
    team: 'Orange City Runners',
    image: '/trunet-profile.png',
  },
  {
    id: 18,
    name: 'Omkar Patil',
    gender: 'Male',
    age: 28,
    city: 'Kolhapur',
    state: 'Maharashtra',
    country: 'India',
    team: 'Western Trailblazers',
    image: '/trunet-profile.png',
  },

];

const AthleteProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const athlete = athletesData.find(a => a.id === parseInt(id));
  
  if (!athlete) {
    return <div className="text-center py-20">Athlete not found</div>;
  }

  const performanceData = {
    personalBests: [
      { event: '5K', time: '14:32', year: '2022' },
      { event: '10K', time: '29:45', year: '2021' },
      { event: 'Half Marathon', time: '1:02:18', year: '2023' },
      { event: 'Marathon', time: '2:08:42', year: '2023' },
    ],
    recentResults: [
      { race: 'Boston Marathon 2023', position: '3rd', time: '2:09:15' },
      { race: 'NYC Half 2022', position: '1st', time: '1:02:45' },
      { race: 'Chicago Marathon 2021', position: '5th', time: '2:10:22' },
    ],
    rankings: [
      { category: 'World Marathon Majors', rank: '8' },
      { category: 'National', rank: '2' },
      { category: 'Regional', rank: '1' },
    ],
    progression: [
      { year: '2018', marathon: '2:25:18' },
      { year: '2019', marathon: '2:19:45' },
      { year: '2020', marathon: '2:15:32' },
      { year: '2021', marathon: '2:10:22' },
      { year: '2022', marathon: '2:09:05' },
      { year: '2023', marathon: '2:08:42' },
    ]
  };

  // Chart data configuration
  const progressionData = {
    labels: performanceData.progression.map(item => item.year),
    datasets: [
      {
        label: 'Marathon Time (HH:MM)',
        data: performanceData.progression.map(item => {
          const [hours, minutes] = item.marathon.split(':');
          return parseFloat(hours) + parseFloat(minutes)/60;
        }),
        borderColor: '#E31E24',
        backgroundColor: 'rgba(227, 30, 36, 0.1)',
        borderWidth: 3,
        pointBackgroundColor: '#E31E24',
        pointRadius: 5,
        pointHoverRadius: 7,
        tension: 0.3,
        fill: true
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const value = context.parsed.y;
            const hours = Math.floor(value);
            const minutes = Math.round((value - hours) * 60);
            return `Time: ${hours}:${minutes.toString().padStart(2, '0')}`;
          }
        }
      }
    },
    scales: {
      y: {
        reverse: true,
        ticks: {
          callback: function(value) {
            return `${Math.floor(value)}:${Math.round((value - Math.floor(value)) * 60).toString().padStart(2, '0')}`;
          }
        },
        title: {
          display: true,
          text: 'Time (HH:MM)'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Year'
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-red-600 to-red-500 pt-24 pb-16 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'52\' height=\'26\' viewBox=\'0 0 52 26\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M10 10c0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6h2c0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4v2c-3.314 0-6-2.686-6-6 0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6zm25.464-1.95l8.486 8.486-1.414 1.414-8.486-8.486 1.414-1.414z\' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-white/10"></div>
        <div className="absolute -left-20 -bottom-20 w-64 h-64 rounded-full bg-white/10"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Profile Image with Back Button */}
            <div className="relative group">
              {/* Back Button - Now positioned relative to the profile image */}
              <button 
                onClick={() => navigate(-1)}
                className="absolute -top-17 z-50 flex cursor-pointer items-center space-x-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-red-300 group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600 group-hover:text-red-700 transition-colors" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">Back to Athelets</span>
              </button>
              
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-white/90 shadow-2xl transform group-hover:scale-105 transition-transform duration-300">
                <img 
                  src={athlete.image} 
                  alt={athlete.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-white px-4 py-1 rounded-full shadow-md border border-gray-100">
                <span className="text-xs font-bold text-red-600">#{athlete.id}</span>
              </div>
            </div>

            {/* Profile Info */}
            <div className="text-center md:text-left mt-6 md:mt-0">
              <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight drop-shadow-sm">{athlete.name}</h1>
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-3">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-gray-800 to-gray-700 text-white shadow-sm">
                  {athlete.team}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white backdrop-blur-sm shadow-sm">
                  {athlete.age} years
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white backdrop-blur-sm shadow-sm">
                  {athlete.gender}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-center md:justify-start space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white/80" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span className="text-white/90 text-sm">
                  {athlete.city}, {athlete.country}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="container mx-auto px-6 -mt-12 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Personal Best Card */}
          <div className="bg-white rounded-xl shadow-lg p-5 border border-gray-100 transform hover:-translate-y-1 transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-red-600 to-red-400 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">Best Marathon</p>
                <p className="text-xl font-bold text-gray-800 mt-1">
                  {performanceData.personalBests.find(pb => pb.event === 'Marathon')?.time}
                </p>
              </div>
            </div>
          </div>

          {/* Ranking Card */}
          <div className="bg-white rounded-xl shadow-lg p-5 border border-gray-100 transform hover:-translate-y-1 transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-gray-800 to-gray-700 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">World Rank</p>
                <p className="text-xl font-bold text-gray-800 mt-1">
                  #{performanceData.rankings.find(r => r.category === 'World Marathon Majors')?.rank}
                </p>
              </div>
            </div>
          </div>

          {/* Recent Result Card */}
          <div className="bg-white rounded-xl shadow-lg p-5 border border-gray-100 transform hover:-translate-y-1 transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-amber-500 to-amber-400 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">Last Race</p>
                <p className="text-xl font-bold text-gray-800 mt-1">
                  {performanceData.recentResults[0].position}
                </p>
              </div>
            </div>
          </div>

          {/* Experience Card */}
          <div className="bg-white rounded-xl shadow-lg p-5 border border-gray-100 transform hover:-translate-y-1 transition-all duration-300 hover:shadow-xl">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-400 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">Experience</p>
                <p className="text-xl font-bold text-gray-800 mt-1">
                  {athlete.age - 18} years
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Chart */}
          <div className="lg:w-2/3">
            <div className="bg-white  shadow-xl overflow-hidden border border-gray-200">
              <div className="px-6 py-4 bg-gradient-to-r from-red-600 to-red-500">
                <h2 className="text-xl font-bold text-white tracking-tight">Performance Progression</h2>
              </div>
              <div className="p-6">
                <div className="h-80">
                  <Line data={progressionData} options={chartOptions} />
                </div>
                <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3">
                  {performanceData.progression.map((year, index) => (
                    <div key={index} className={`bg-gray-50  p-3 text-center transition-all duration-200 hover:bg-gray-100 ${index === performanceData.progression.length - 1 ? 'ring-2 ring-red-500' : ''}`}>
                      <p className="text-xs text-gray-500 font-medium">{year.year}</p>
                      <p className="text-lg font-bold text-red-600 mt-1">{year.marathon}</p>
                      <div className={`h-1 mt-2 rounded-full ${index === performanceData.progression.length - 1 ? 'bg-red-500' : 'bg-gray-200'}`}></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Stats */}
          <div className="lg:w-1/3 space-y-6">
            {/* Personal Bests */}
            <div className="bg-white  shadow-xl overflow-hidden border border-gray-200">
              <div className="px-6 py-4 bg-gradient-to-r from-gray-800 to-gray-700">
                <h2 className="text-xl font-bold text-white tracking-tight">Personal Bests</h2>
              </div>
              <div className="divide-y divide-gray-100">
                {performanceData.personalBests.map((pb, index) => (
                  <div key={index} className="p-4 hover:bg-gray-50 transition-colors group">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-medium text-gray-900 group-hover:text-red-600 transition-colors">{pb.event}</h3>
                        <p className="text-xs text-gray-500 mt-1">{pb.year}</p>
                      </div>
                      <span className="text-lg font-bold text-red-600">{pb.time}</span>
                    </div>
                    <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className="bg-gradient-to-r from-red-600 to-red-400 h-1.5 rounded-full" 
                        style={{ width: `${100 - index * 20}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Results */}
            <div className="bg-white  shadow-xl overflow-hidden border border-gray-200">
              <div className="px-6 py-4 bg-gradient-to-r from-amber-500 to-amber-400">
                <h2 className="text-xl font-bold text-white tracking-tight">Recent Results</h2>
              </div>
              <div className="divide-y divide-gray-100">
                {performanceData.recentResults.map((result, index) => (
                  <div key={index} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-gray-900">{result.race}</h3>
                        <div className="mt-2 flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            result.position === '1st' ? 'bg-yellow-100 text-yellow-800' :
                            result.position === '2nd' ? 'bg-gray-100 text-gray-800' :
                            result.position === '3rd' ? 'bg-amber-100 text-amber-800' :
                            'bg-gray-50 text-gray-600'
                          }`}>
                            {result.position}
                          </span>
                          <span className="text-xs text-gray-500">{result.time}</span>
                        </div>
                      </div>
                      <div className="text-xs text-gray-400">
                        {2023 - index}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Biography Section */}
        <div className="mt-8 bg-white  shadow-xl overflow-hidden border border-gray-200">
          <div className="px-6 py-4 bg-gradient-to-r from-red-600 to-red-500">
            <h2 className="text-xl font-bold text-white tracking-tight">Athlete Profile</h2>
          </div>
          <div className="p-6">
            <p className="text-gray-700 mb-4">
              {athlete.name} is a professional runner from {athlete.city}, {athlete.country}, 
              competing with {athlete.team}. With a career spanning over {athlete.age - 18} years, 
              {athlete.gender === 'Male' ? ' he' : ' she'} has established {athlete.gender === 'Male' ? 'himself' : 'herself'} 
              as one of the top athletes in {athlete.gender === 'Male' ? 'his' : 'her'} category.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="bg-gray-50 rounded-lg p-5">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  Training Regimen
                </h3>
                <p className="text-gray-600 text-sm">
                  Specializes in high-altitude training with weekly mileage of 120-140km. Focuses on tempo runs and hill repeats for endurance building.
                </p>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center text-sm text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                    </svg>
                    <span>6 days/week training schedule</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                    </svg>
                    <span>2 strength sessions per week</span>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-5">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  Career Highlights
                </h3>
                <ul className="text-gray-600 text-sm space-y-2">
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">•</span>
                    <span>{performanceData.recentResults[0].race} - {performanceData.recentResults[0].position}</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">•</span>
                    <span>Personal best of {performanceData.personalBests.find(pb => pb.event === 'Marathon')?.time} in marathon</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">•</span>
                    <span>Ranked #{performanceData.rankings.find(r => r.category === 'National')?.rank} nationally</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AthleteProfile;








