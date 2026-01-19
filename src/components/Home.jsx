import React, { useEffect } from 'react';
import Marquee from 'react-fast-marquee';
import { useLoaderData, useNavigate } from 'react-router';
import Rating from '../assets/icon-ratings.png';
import AnimatedCard from "../components/AnimatedCard";

const Home = () => {
  useEffect(()=>{
        document.title= 'GameHub - Home'
      })
    const data = useLoaderData();
    const games = Array.isArray(data) ? data.slice(0, 6) : [];
    const navigate = useNavigate();
    



    return (
        <div>
            {/* Slider Section*/}

            <Marquee pauseOnHover={true} style={{ cursor: 'pointer' }}>
                {games.map((game) => (

                    <div 
                    key={game.id}
                    onClick={() => navigate(`/games/${game.id}`)}
                    className='aspect-square flex mt-20'>
                        <img src={game.coverPhoto} alt="slider" className='rounded-3xl max-h-100 max-w-100 mr-10'/>
                    </div>
                ))}
            </Marquee>
                

            {/* Popular Games */}
            <div className="text-center mt-15">
                <h2 className="text-4xl font-extrabold pb-2">Popular Games</h2>
                <p>Explore All Trending Games</p>
            </div>

      <AnimatedCard>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-10">
        {games.map((game) => (
          <div
            key={game.id}
            onClick={() => navigate(`/games/${game.id}`)}
            className="aspect-square border rounded-xl p-4 cursor-pointer hover:shadow-lg hover:scale-105 transition "
          >
            <img src={game.coverPhoto} alt={game.title} className="rounded-lg mb-2 h-full w-full object-cover" />
            <h2 className="font-bold text-lg">{game.title}</h2>
            <div className="flex justify-between text-sm text-gray-500">
              <p className='pt-2'>{game.category}</p>
              <p className='flex gap-1 pt-2 font-extrabold items-center'>{game.ratings}<img src={Rating} alt="icon" className='max-h-4'/></p>
            </div>
          </div>
        ))}
      </div>
      </AnimatedCard>


      <div className="text-center mb-10">
        <button onClick={() => navigate('/games')} className="btn btn-primary">
          Show All Apps
        </button>
      </div>

        {/* News Letter Section */}

      <div className='flex flex-col gap-5 items-center mt-30'>
        <h2 className='text-gray-500 text-center md:font-extrabold md:text-4xl'>Subscribe for Updates on Our Latest Launches!</h2>

        <div className="join">
  <div>
    <label className="input validator join-item">
      <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeWidth="2.5"
          fill="none"
          stroke="currentColor"
        >
          <rect width="20" height="16" x="2" y="4" rx="2"></rect>
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
        </g>
      </svg>
      <input type="email" placeholder="mail@site.com" required />
    </label>
    <div className="validator-hint hidden">Enter valid email address</div>
  </div>
  <button className="btn btn-primary join-item">Join</button>
</div>

      </div>
        </div>
    );
};

export default Home;