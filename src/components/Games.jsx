import React, { useEffect } from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import Rating from '../assets/icon-ratings.png';
import AnimatedCard from "../components/AnimatedCard";

const Games = () => {
  useEffect(()=>{
        document.title= 'GameHub - Games'
      })
const games = useLoaderData();
const navigate = useNavigate();

    return (

      <AnimatedCard>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-10">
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
    );
};

export default Games;