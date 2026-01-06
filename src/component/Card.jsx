import React from 'react'

const Card = ({ name, coverImage, profileImage, stats,bio}) => {
  return (
    <div className='Card border border-gray-200 flex flex-col h-90 w-70 rounded-3xl p-2 relative'>
      <div className="profile absolute top-20 left-25 h-22 w-22 bg-cover bg-center bg-no-repeat rounded-full" style={{ backgroundImage: `url(${profileImage})` }}></div>
      <div className="item-1 h-30 w-full bg-cover bg-center bg-no-repeat rounded-3xl" style={{ backgroundImage: `url(${coverImage})` }}></div>
      <div className="item-2 flex-[5.5]">
            <div className='flex flex-col gap-0.5 flex-1 h-full justify-center items-center'>
              <div className='text-2xl font-semibold'>
                <h1 className='mt-1.5'>{name}</h1>
              </div>
              <div>
                <p className='text-sm text-center'>{bio}</p>  
              </div>
            </div>
      </div>
      <div className="item-3 flex items-center justify-around border border-gray-200 h-15 w-full  bg-[#F5F5F5] rounded-xl">
          <div className='flex flex-col items-center'>
                <p className='text-lg font-semibold'>{stats.likes / 1000}k</p>
                <p className='text-sm text-gray-500'>Likes</p>
          </div>
          <div className='flex flex-col items-center'>
                <p className='text-lg font-semibold'>{stats.posts}</p>
                <p className='text-sm text-gray-500'>Posts</p>
          </div>
          <div className='flex flex-col items-center'>
                <p className='text-lg font-semibold'>{stats.views / 1000}K</p>
                <p className='text-sm text-gray-500'>Views</p>
          </div>
          
      </div>
      <div className="item-4 flex-1"></div>



    </div>
  )
}

export default Card;
