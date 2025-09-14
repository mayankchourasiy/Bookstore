import React from 'react'

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Slider from "react-slick";

import list from '../../public/data/list.json'
import Crads from './Crads';

const Freebook = () => {

    const freeList = list.filter((data)=>
    data.category === "Free");

    console.log(freeList)

     var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };





  return (
    <>
    <div className='max-w-screen-2xl container mx-auto md:px-15 px-4'>
    <div className=''>

        <h1 className='font-semibold  text-xl mt-12 '>Free Offered Course</h1>
        <p className='mt-5 text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam consectetur in non expedita repudiandae eaque omnis perferendis iste ad soluta?</p>
        </div>


        <div className=''>
      <Slider {...settings} className=''>
        {
            freeList.map((item)=>(
               <Crads key={item.id} item={item}/>
            ))
        }
      </Slider>
    </div>

    </div>
    </>
  )
}

export default Freebook