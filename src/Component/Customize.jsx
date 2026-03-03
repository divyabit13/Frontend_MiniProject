import React, { useState, useEffect, useRef } from 'react';
import Nav from './Nav';
import { useNavigate, useLocation } from 'react-router-dom';
import Review from './Review';

function Customize() {
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const product = location.state || {
    image: '/T-shirt.jpg',
    name: 'Custom T-Shirt',
    price: 250,
    description:
      'Create your perfect custom t-shirt with our high-quality cotton blend fabric. Our advanced printing technology ensures vibrant colors and long-lasting designs.',
  };

  const [count, setCount] = useState(1);
  const [selectedColor, setSelectedColor] = useState('');
  const [activeSize, setActiveSize] = useState(null);
  const [customText, setCustomText] = useState('');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isAdded, setIsAdded] = useState(false);

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  const colorImagesMap = {
    'custom t-shirt': {
      white: '/T-shirt_White.png',
      black: '/T-shirt.png',
      red: '/T-shirt_RED.jpg',
      blue: '/T-shirt_blue.jpg',
      yellow: '/T-shirt_yellow1.png',
      pink: '/T-shirt_pink.jpg',
    },
    'coffee mug': {
      white: '/coffeeMug.jpg',
      black: '/black_mug.jpg',
      red: '/red_mug.jpg',
      blue: '/blue_mug.jpg',
      yellow: '/yellow_mug.jpg',
      pink: '/pink_mug.jpg',
    },
    'custom pillow': {
      black: '/Pillow.jpg',
      white: '/white_pillow.jpg',
      red: '/red_pillow.jpg',
      blue: '/blue_pillow.jpg',
      yellow: '/yellow_pillow.jpg',
      pink: '/pink_pillow.jpg',
    },
    'photo frame': {
      black: '/Frame.jpg',
      white: '/white_frame.jpg',
      red: '/red_frame.jpg',
      blue: '/blue_frame.jpg',
      yellow: '/yellow_frame.jpg',
      pink: '/pink_frame.jpg',
    },
    'custom phone case': {
      black: '/PhoneCase.jpg',
      white: 'white_case.jpg',
      red: '/red_case.jpg',
      blue: '/blue_case.jpg',
      yellow: '/yellow_case.jpg',
      pink: '/pink_case.jpg',
    },
    'gift card': {
      white: '/giftcard.jpg',
      black: '/black_card.jpg',
      red: '/red_card.jpg',
      blue: '/blue_card.jpg',
      yellow: '/yellow_card.jpg',
      pink: '/pink_card.jpg',
    },
  };

  const productDescriptions = {
    'custom t-shirt':
      'Create your perfect custom T-shirt with our soft, breathable cotton fabric and premium print quality. Personalize it with your favorite design, name, or image to reflect your unique personality. Whether you’re dressing up for an event, creating a team look, or gifting someone special, this T-shirt combines comfort, durability, and creativity in one perfect fit.',
    'coffee mug':
      'Start your day with a touch of personality using our premium custom coffee mug. Crafted from durable, heat-resistant ceramic, it’s perfect for your favorite hot or cold beverages. Add a design, quote, or photo to make it uniquely yours. Microwave and dishwasher-safe for easy care, it’s an ideal choice for your home, office, or as a heartfelt gift that brightens someone’s day.',
    'custom pillow':
      'Bring warmth and personality to any space with our soft, customizable pillows. Made from plush materials for lasting comfort, they’re perfect for bedrooms, living rooms, or cozy corners. Add your favorite image, quote, or design to create a truly personal touch. A great gift for family, friends, or yourself.',
    'photo frame':
      'Capture your most cherished memories with our elegant custom photo frames. Designed with high-quality materials, these frames add sophistication to any room. Personalize them with names, dates, or designs to make each memory even more special. Ideal for home décor, office spaces, or heartfelt gifting.',
    'custom phone case':
      'Protect your phone while showcasing your personality with our stylish, durable custom phone cases. Choose your favorite color and personalize it with your own image, name, or creative design. Slim, lightweight, and built to last, it’s the perfect blend of protection and personal expression for your device.',
    'gift card':
      'Make gifting easy and thoughtful with our customizable gift cards. Add your favorite design, image, or a heartfelt message to make it extra special. Whether it’s for birthdays, festivals, or special occasions, our gift cards let your loved ones choose what they truly want — all while showing your care and creativity.',
  };

  const productKey = product.name.toLowerCase();
  const colorImages = colorImagesMap[productKey] || {};
  const productDescription =
    productDescriptions[productKey] || product.description;

  const increase = () => setCount(count + 1);
  const decrease = () => {
    if (count > 1) setCount(count - 1);
  };

  const totalPrice = product.price * count;

  const handleAddToCart = () => {
    const itemToAdd = {
      name: product.name,
      price: Number(product.price),
      quantity: count || 1,
      total: Number(product.price) * (count || 1),
      color: selectedColor,
      size: activeSize,
      customText: customText,
      uploadedImage: uploadedImage ? URL.createObjectURL(uploadedImage) : null,
      image: colorImages[selectedColor] || product.image,
    };

    const existingCart = JSON.parse(localStorage.getItem('cartItems')) || [];
    existingCart.push(itemToAdd);
    localStorage.setItem('cartItems', JSON.stringify(existingCart));

    setIsAdded(true); // ✅ Button text changes
  };

  const review = [
    {
      response:
        "Amazing quality and fast delivery! My custom t-shirt turned out exactly as I imagined.",
      name: '- Sarah Johnson',
    },
    {
      response:
        "Perfect gift for my mom's birthday. The photo frame was beautiful and arrived quickly.",
      name: '- Mike Chen',
    },
    {
      response:
        "Excellent customer service and the customization process was so easy to use!",
      name: '- Emma Davis',
    },
  ];

  return (
    <div>
      <Nav />
      <h2 onClick={() => navigate('/')} className="cust1">
        &#8592; Back to Products
      </h2>

      <div className="customCon1">
        <div className="CustomDiv1">
          <img
            src={colorImages[selectedColor] || product.image}
            className="customImg"
            alt={product.name}
          />
        </div>

        <div>
          <h1 className="c1">{product.name}</h1>
          <p className="c2">4.8 (124 reviews)</p>
          <h2 className="c3">₹ {product.price}</h2>

          <h4 className="c4">Customize Your Product</h4>
          <form>
            <p className="c5">Custom Text</p>
            <br />
            <input
              type="text"
              placeholder="Your Text Here"
              className="customInput"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
            />

            <br />
            <br />

            <div className="customize-container">
              <p className="c5">Upload Image</p>
              <br />
              <input
                type="file"
                accept="image/*"
                className="customInput"
                ref={fileInputRef}
                onChange={(e) => setUploadedImage(e.target.files[0])}
              />

              {uploadedImage && (
                <div className="preview-container">
                  <img
                    src={URL.createObjectURL(uploadedImage)}
                    alt="Preview"
                    className="preview-img"
                  />
                  <button
                    type="button"
                    className="remove-img-btn"
                    onClick={() => {
                      setUploadedImage(null);
                      fileInputRef.current.value = '';
                    }}
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>

            <br />

            <p className="c6">Color</p>
            <br />
            <div className="colorOptions">
              {Object.keys(colorImages).map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`colorBtn ${color} ${
                    selectedColor === color ? 'selectedColor' : ''
                  }`}
                  onClick={() => setSelectedColor(color)}
                ></button>
              ))}
            </div>

            {selectedColor && (
              <p className="selectedColorName">
                Selected Color: <b>{selectedColor.toUpperCase()}</b>
              </p>
            )}
          </form>

          {product.name.toLowerCase().includes('t-shirt') && (
            <>
              <p className="c7">Size</p>
              <div className="size-options">
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`size ${activeSize === size ? 'active-size' : ''}`}
                    onClick={() => setActiveSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {activeSize && (
                <p className="selectedSizeText">
                  Selected Size: <b>{activeSize}</b>
                </p>
              )}
            </>
          )}

          <p className="c8">Quantity</p>
          <br />
          <div className="quantity-control">
            <button type="button" onClick={decrease} className="countbtn">
              -
            </button>
            <h3 className="count">{count}</h3>
            <button type="button" onClick={increase} className="countbtn">
              +
            </button>
          </div>

          <br />

          {/* ✅ Add to Cart button with Added Successfully text */}
          <button
            className="cusButton"
            onClick={handleAddToCart}
            disabled={isAdded}
          >
            {isAdded ? 'Added Successfully' : `Add to Cart - ₹ ${totalPrice}`}
          </button>
        </div>
      </div>

      <div className="cusdes">
        <h3>Product Description</h3>
        <p className="cusdes1">{productDescription}</p>
      </div>

      <div className="cusreview">
        <Review review={review} />
      </div>
    </div>
  );
}

export default Customize;
