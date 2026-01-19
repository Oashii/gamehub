import React from 'react';
import Error from '../assets/error-404.png'
import { useRouteError, Link } from 'react-router';



const ErrorPage = () => {

    const error = useRouteError();

    return (
        <div className="text-center mt-20">
      <img src={Error} alt="error image" className='mx-auto'/>
      <p className="text-xl my-4">
        {error?.status === 404
          ? "Page not found. Maybe it’s been moved or deleted."
          : "Something went wrong."}
      </p>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </div>
    );
};

export default ErrorPage;