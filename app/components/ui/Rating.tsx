import { Star, StarHalf } from 'lucide-react';
import React, { FC } from 'react'
interface RatingProps {
    rating?: number;
}

const Rating: FC<RatingProps> = ({ rating }) => {
    const stars = [];

    for(let i= 1; i <= 5; i++) {
        if(rating && i <= rating){
            stars.push(<Star key={i} fill="#fde047" className="text-yellow-400" size={18} />); // filled star
            
        } else if (i === Math.ceil(rating || 0) && rating && !Number.isInteger(rating)){
            stars.push(
                // <StarHalf fill="#fde047" className="text-yellow-400" size={18}/>
                <Star key={i} className="text-yellow-400" size={18}>
                   <StarHalf  fill="#fde047" className="text-yellow-400"/> 
                </Star>
            )
        } else {
            stars.push(<Star key={i} className="text-yellow-400" size={18} />) // empty star
        }
    }
  return (
    <div className='flex gap-1'>{stars}</div>
  )
}

export default Rating