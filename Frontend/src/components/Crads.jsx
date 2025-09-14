import React from 'react'

const Crads = ({item}) => {

    console.log(item)
    return (
        <>
            <div className='flex items-center justify-center mt-12  '>
                <div className="card hover:scale-95 duration-90 scroll-smooth bg-base-100 w-92 rounded-2xl p-2 shadow-sm">
                    <figure>
                        <img className='rounded-4xl'
                            src={item.image}
                            alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">
                            {item.name}
                            <div className="badge badge-secondary">{item.category} </div>
                        </h2>
                        <p>{item.title}</p>
                        <div className="card-actions justify-between">
                            <div className="badge badge-outline">${item.price}</div>
                            <div className="badge badge-outline hover:bg-pink-600 duration-200 hover:font-extrabold">Buy now</div>
                        </div>
                    </div>
                </div>
            </div>
        </>)
}

export default Crads