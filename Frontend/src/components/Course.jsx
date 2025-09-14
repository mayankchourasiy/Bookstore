import React from 'react'
import list from '../../public/data/list.json'
import Crads from './Crads'
import { Link } from 'react-router-dom'

const Course = () => {

    console.log(list)
    return (
        <>
            <div className='max-w-screen-2xl container mx-auto md:px-15 px-4 '>
                <div className=' items-center justify-center text-center mt-30'>
                    <h1 className='md:text-2xl font-medium'>We're delighted to have you <span className='text-pink-600'>Here! :)</span></h1>
                    <p className='mt-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint corporis deleniti, iste facilis eum rem optio quibusdam amet aliquid corrupti nostrum doloremque aliquam dignissimos dolorem. Architecto aperiam dolorem ratione exercitationem ex autem minima explicabo perspiciatis
                        ducimus consequatur alias odio
                        cupiditate blanditiis maiores,
                        magnam dolorum veritatis iusto
                        harum quia reprehenderit unde.</p>
                    <Link to={'/'}><button className="btn mt-6 btn-soft btn-secondary">Back</button>
                    </Link>

                </div>
                <div className='mt-12 gap-4 grid grid-cols-1 md:grid-cols-4'>
                    {list.map((item) =>
                        <Crads item={item} key={item.id} />
                    )}
                </div>
            </div>
        </>
    )
}

export default Course