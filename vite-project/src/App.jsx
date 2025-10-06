
import './App.css'

function App() {


  return (
    <>
    {/* Header Section */}
    <div  className='nav-bar'>
     <nav className='nav-links'>
      <ul className='lists'>
        <h2>Acharya Darshini</h2>
    <li>Home</li>
    <li>About</li>
    <li>Menu</li>
    <li>Contact</li>
    </ul>
     </nav>
      </div>

     {/*About Section*/}
     <div className='About'>
      <h1 className='header'>Pure Veg-resturant</h1>
      <h3 className='para'>We are Celebrating our 15th aniversary of this Hotel.For this celebration we are giving 50%</h3>
     </div>
     {/*Menu Section*/}
      <h2 className='menu-card'>Menu</h2>
     <div className='Card'>

      <div className='card-1'>
          <h2>Dosa</h2>
          <p className='para-1'>Today's Special Mysuru malsa Dosa</p>
          </div>
          <div className='card-2'>
             <h2>Idli</h2>
          <p className='para-2'>Today's Special Mysuru malsa idli</p>
          </div>
          <div className='card-3'>
             <h2>Konkani Meal </h2>
          <p className='para-3'>Today's Special Konkan specail Meal </p>
          </div>

     </div>
      {/* Footer Section */}
      <footer >
    <div className='footer'>
      <div className='footer-para'>
      <p>Contact Number:+918867650246</p>
      <p>Email:acharyadarshini@gmail.com</p>
      </div>
      <div className>
      <a href="#">Instagram</a>
      </div>
          </div>
          </footer>
   
    </>
  )
}

export default App
