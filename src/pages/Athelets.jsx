import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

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

const Athelets = () => {
  const [search, setSearch] = useState('');
  const [gender, setGender] = useState('');
  const [city, setCity] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  const filteredAthletes = athletesData.filter((athlete) => {
    return (
      athlete.name.toLowerCase().includes(search.toLowerCase()) &&
      (gender === '' || athlete.gender === gender) &&
      (city === '' || athlete.city.toLowerCase() === city.toLowerCase())
    );
  });

  const athletesPerPage = 12;
  const totalPages = Math.ceil(filteredAthletes.length / athletesPerPage);
  const startIndex = (currentPage - 1) * athletesPerPage;
  const currentAthletes = filteredAthletes.slice(startIndex, startIndex + athletesPerPage);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="bg-white py-12 px-6 md:px-20">
      <h2 className="text-6xl font-extrabold text-black mb-8 text-center">Explore <span className="text-6xl font-extrabold text-[#E31E24] mb-8 text-center"> Athletes</span></h2>

      {/* Filters */}
      <div className="grid md:grid-cols-3 gap-4 mb-10">
        <input
          type="text"
          placeholder="Search by name..."
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-[#E31E24]"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
        <select
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-[#E31E24]"
          value={gender}
          onChange={(e) => {
            setGender(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <input
          type="text"
          placeholder="Filter by city"
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-[#E31E24]"
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* List */}
      <div className="overflow-x-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-y-6 gap-x-10">
          {currentAthletes.map((athlete) => (
            <div
              key={athlete.id}
              className="group flex gap-4 items-center p-3 border-b border-gray-200 hover:bg-[#fef2f2] transition duration-200 rounded-md cursor-pointer"
              onClick={() => navigate(`/athelets/${athlete.id}`)}
            >
              <img
                src={athlete.image}
                alt={athlete.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-lg text-[#0A0A23] group-hover:text-[#E31E24]">{athlete.name}</p>
                <p className="text-sm text-gray-600">
                  {athlete.gender} | {athlete.age} yrs
                </p>
                <p className="text-sm text-gray-500">
                  {athlete.city}, {athlete.state}, {athlete.country}
                </p>
                <p className="text-xs mt-1 text-[#E31E24] font-medium">{athlete.team}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* No Results */}
      {filteredAthletes.length === 0 && (
        <p className="text-center text-gray-500 mt-10">No athletes match the filter.</p>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-10 gap-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-4 py-1 rounded-full border text-sm ${
                currentPage === i + 1
                  ? 'bg-[#E31E24] text-white'
                  : 'bg-white text-[#E31E24] border-[#E31E24]'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </section>
  );
};

export default Athelets;







