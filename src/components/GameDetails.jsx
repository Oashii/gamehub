import React, { useEffect } from 'react';
import Rating from '../assets/icon-ratings.png';
import { useLoaderData, NavLink } from 'react-router';


const GameDetails = () => {
  useEffect(()=>{
        document.title= 'GameHub - Game Details'
      })
    const game = useLoaderData();

        if (!game) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-3xl font-bold text-gray-600">Game Not Found 😢</h2>
        <p className="mt-2">The game you are looking for does not exist or has been removed.</p>
        <NavLink to="/">
          <button className="btn btn-info mt-4">Back to Home</button>
        </NavLink>
      </div>
    );
  }

    return (
    <div className="p-10">
      <div className="flex flex-col md:flex-row gap-10">
        <img
          src={game.coverPhoto}
          alt={game.title}
          className="max-w-[300px] max-h-[300px] md:w-1/3 rounded-xl shadow-md"
        />
        <div>
          <h1 className="text-4xl font-bold pb-2">{game.title}</h1>
          <p className="py-2 text-cyan-400 font-bold">
            <span className="font-bold text-gray-400">Developed By: </span> {game.developer}
          </p>
          <div className="flex gap-4">
            <p className="flex gap-1 pt-2 font-bold"> <span className='font-bold text-gray-500'>Genre:</span> {game.category}
            </p>
            <p className="flex gap-1 pt-2"> <span className='font-bold text-gray-500'>Rated:</span>
              {game.ratings}<img src={Rating} alt="icon" className="max-h-5 max-w-5" /> 
            </p>
          </div>
          <a href={game.downloadLink} target='_blank'><button className='btn btn-primary mt-3'>Install</button></a>
        </div>
      </div>

      <div>
        <h2 className="font-extrabold text-3xl mt-10 pb-5">Description</h2>
        <p className="text-wrap">{game.description}</p>
      </div>
    </div>
    );
};

export default GameDetails;