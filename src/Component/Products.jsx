import React from 'react';
import { useCart } from './CartProvider'; 
import { useNavigate } from 'react-router-dom';


function Products(props) {

    const {image,name,description,price,btn1,btn2} = props.gift;
    const { addToCart} = useCart();
    const navigate = useNavigate();



    const customizeProduct = () => {
    const customItem = {
      name: name + " (Customized)",
      price: price + 50, 
      image,
    };
    addToCart(customItem);
  };

    const handleOrderNow = () => {
    navigate('/orderSuccess');  // 👈 redirects to the OrderSuccess page
  };

  return (
    <>
    <div className='menu'>
    <div>
        <img src={image} className='image'/>
        <h3 className='name'>{name}</h3>
        <p className='description'>{description}</p>
        <h2 className='price'>₹ {price}</h2>
        <div className='btns'>
        <button onClick={()=>navigate('/customize',{ state: { image, name, description, price } })} className='button1'>{btn1}</button>
        </div>
    </div>
    </div>
    </>
  )
}

export default Products