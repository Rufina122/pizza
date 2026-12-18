import { useState } from 'react'
const assetUrl = (path) => import.meta.env.BASE_URL + path.replace(/^\/+/, '')

const pizzas = [
  { name: 'Italian', description: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...', price: '8,35', imageScale: 0.989, image: '/assets/figma/menu/italian.png' },
  { name: 'Venecia', description: 'Filling: basil, potato, tomato, mushrooms, cheese, olives, meat...', price: '7,35', imageScale: 1.025, image: '/assets/figma/menu/venecia.png' },
  { name: 'Meat', description: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...', price: '9,35', imageScale: 1.064, image: '/assets/figma/menu/meat.png' },
  { name: 'Cheese', description: 'Filling: basil, potato, tomato, mushrooms, cheese, olives, meat...', price: '8,35', imageScale: 1.038, image: '/assets/figma/menu/cheese.png' },
  { name: 'Argentina', description: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...', price: '7,35', imageScale: 0.947, image: '/assets/figma/menu/argentina.png' },
  { name: 'Mushroom', description: 'Filling: basil, potato, tomato, mushrooms, cheese, olives, meat...', price: '6,35', imageScale: 0.955, image: '/assets/figma/menu/gribnaya.png' },
  { name: 'Tomato', description: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...', price: '7,35', imageScale: 0.962, image: '/assets/figma/menu/tomato.png' },
  { name: 'Italian x2', description: 'Filling: basil, potato, tomato, mushrooms, cheese, olives, meat...', price: '8,35', imageScale: 0.932, image: '/assets/figma/menu/italian-x2.png' },
]

const events = [
  { title: 'HOW WE COOK', image: '/assets/figma/events/how-we-cook.png', layout: 'event-one' },
  { title: 'OUR BLOG', image: '/assets/figma/events/blog.png', layout: 'event-two' },
  { title: 'TWO PIZZAS FOR THE PRICE OF ONE', image: '/assets/figma/events/two-pizza.png', layout: 'event-three' },
  { title: 'KITCHEN TOUR', image: '/assets/figma/events/kitchen-tour.png', layout: 'event-four' },
  { title: 'FREE COFFEE WITH 3 PIZZAS', image: '/assets/figma/events/free-coffee.png', layout: 'event-five' },
  { title: 'OUR INSTAGRAM', image: '/assets/figma/events/instagram.png', layout: 'event-six' },
  { title: 'WHERE ARE YOU LOCATED? CHOOSE US!', image: '/assets/figma/events/choose-us.png', layout: 'event-seven' },
]

function Button({ children, variant = 'primary', ...props }) {
  return <button className={`button button-${variant} focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-400`} {...props}>{children}</button>
}

function Header({ cartCount, onCart }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [['Home', '#home'], ['Menu', '#menu'], ['Events', '#events'], ['About us', '#about']]
  return (
    <header className="header">
      <a className="brand" href="#home">pizzashop</a>
      <button className="menu-toggle" aria-label="Open navigation" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
        {links.map(([label, href]) => <a key={label} onClick={() => setMenuOpen(false)} href={href}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <a className="login-link" href="#contact">Log in</a>
        <button className="cart-button" onClick={onCart} aria-label="Open cart">◉<span>{cartCount}</span></button>
      </div>
    </header>
  )
}

function Hero({ onOrder }) {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <h1>The Fastest<br />Delivery<br />Pizza <img className="hero-lightning" src={assetUrl("/assets/figma/hero/lightning.svg")} alt="" /></h1>
        <p>We will deliver juicy pizza for your family in 30 minutes. If the courier is late — pizza is free!</p>
        <div className="hero-video">
          <span className="eyebrow">Cooking process:</span>
          <div className="video-thumb">
            <img src={assetUrl('/assets/figma/hero/process.png')} alt="Pizza cooking process" />
            <span className="play">▶</span>
          </div>
        </div>
        <div className="hero-ctas">
          <Button onClick={onOrder}>To order</Button>
          <Button variant="outline" onClick={onOrder}>Pizza-Menu</Button>
        </div>
      </div>
      <div className="hero-art">
        <img src={assetUrl('/assets/figma/hero/main.png')} alt="Freshly baked pizza" />
        <img className="hero-sticker" src={assetUrl("/assets/figma-11.png")} alt="" />
        <img className="fries-sticker" src={assetUrl("/assets/figma-08.png")} alt="" />
      </div>
    </section>
  )
}

function SectionTitle({ children, centered = true }) {
  return <div className={`section-title ${centered ? 'text-center' : ''}`}><h2>{children}</h2></div>
}

function PizzaCard({ pizza, onAdd }) {
  const [size, setSize] = useState('28')
  const [quantity, setQuantity] = useState(1)
  return (
    <article className="pizza-card">
      <div className="pizza-photo"><img src={assetUrl(pizza.image)} alt={pizza.name} style={{ "--pizza-scale": pizza.imageScale }} loading="lazy" /></div>
      <h3>{pizza.name}</h3>
      <p>{pizza.description}</p>
      <div className="sizes" aria-label="Choose pizza size">
        {['22', '28', '33'].map((option) => <button key={option} className={size === option ? 'size active' : 'size'} onClick={() => setSize(option)}>{option}</button>)}
      </div>
      <button className="ingredients">+ Ingredients</button>
      <div className="pizza-buy">
        <strong>{pizza.price}<sup>$</sup></strong>
        <div className="quantity"><button aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><span>{quantity}</span><button aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}>+</button></div>
      </div>
      <Button onClick={() => onAdd(pizza, quantity, size)}>Order Now</Button>
    </article>
  )
}

function PizzaGrid({ items, onAdd }) {
  return <div className="pizza-grid grid grid-cols-2 lg:grid-cols-4 gap-x-[14px] gap-y-[26px] lg:gap-x-[38px] lg:gap-y-[44px]">{items.map((pizza) => <PizzaCard key={pizza.name} pizza={pizza} onAdd={onAdd} />)}</div>
}

function MenuSection({ onAdd }) {
  const [category, setCategory] = useState('Show All')
  const categories = ['Show All', 'Meat', 'Vegetarian', 'Sea products', 'Mushroom']
  const filtered = category === 'Show All' ? pizzas.slice(0, 4) : pizzas.filter((pizza) => {
    const matchingName = { Meat: 'Meat', Vegetarian: 'Tomato', 'Sea products': 'Venecia', Mushroom: 'Mushroom' }[category]
    return pizza.name === matchingName
  })
  return <section className="section menu-section" id="menu">
    <SectionTitle>Menu</SectionTitle>
    <div className="tabs">{categories.map((item) => <button key={item} className={`tab ${category === item ? 'active' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
    <PizzaGrid items={filtered} onAdd={onAdd} />
  </section>
}

function PopularSection({ onAdd }) {
  return <section className="section popular-section">
    <div className="popular-banner" style={{ backgroundImage: 'linear-gradient(90deg,rgba(18,8,1,.45),rgba(18,8,1,.28)),url(' + assetUrl('/assets/figma/menu/popular-banner.png') + ')' }}>
      <h2>MOST POPULAR PIZZA</h2>
    </div>
    <PizzaGrid items={pizzas.slice(4)} onAdd={onAdd} />
  </section>
}

function EventCard({ event }) {
  return <article className={"event-card " + event.layout} style={{ backgroundImage: 'linear-gradient(90deg,rgba(18,8,1,.78),rgba(18,8,1,.12)),url(' + assetUrl(event.image) + ')' }}>
    <h3>{event.title}</h3><a href="#contact">More</a>
  </article>
}
function EventsSection() {
  return <section className="section events-section" id="events">
    <img className="event-egg" src={assetUrl("/assets/figma/events/egg-bacon.png")} alt="" />
    <img className="event-burrito" src={assetUrl("/assets/figma/events/burrito.png")} alt="" />
    <img className="event-coffee" src={assetUrl("/assets/figma/events/coffee-cup.png")} alt="" />
    <div className="events-grid">
      {events.map((event) => <EventCard key={event.title} event={event} />)}
      <div className="events-heading"><SectionTitle centered={false}>Events</SectionTitle><p>There are regular events in our pizzeria that will allow you to eat delicious food for a lower price!</p></div>
    </div>
  </section>
}

function AboutSection() {
  return <section className="section about-section" id="about">
    <div className="about-copy"><SectionTitle centered={false}>About us</SectionTitle>
      <p>In just a couple of years, we have opened 6 outlets in different cities: Kazan, Chelyabinsk, Ufa, Samara, Izhevsk, and in the future we plan to develop the network in other major cities of Russia.</p>
      <div className="about-mini" aria-label="A selection of five pizzas">
        {[
          { image: '/assets/figma/about/pizza-left.png', name: 'Italian pizza', className: 'about-pizza-left' },
          { image: '/assets/figma/about/pizza-margherita.png', name: 'Margherita pizza', className: 'about-pizza-margherita' },
          { image: '/assets/figma/about/pizza-overlap.png', name: 'Vegetable pizza', className: 'about-pizza-overlap' },
          { image: '/assets/figma/about/pizza-center.png', name: 'Mushroom pizza', className: 'about-pizza-center' },
          { image: '/assets/figma/about/pizza-right.png', name: 'Pepperoni pizza', className: 'about-pizza-right' },
        ].map((pizza) => <div key={pizza.className} className={"about-pizza " + pizza.className}><img src={assetUrl(pizza.image)} alt={pizza.name} loading="lazy" /></div>)}
      </div>
      <p>The kitchen of each point is at least 400–500 sq. m, hundreds of employees, smoothly performing work in order to receive / prepare / form / deliver customer orders on time.</p>
    </div>
    <div className="about-art"><img src={assetUrl('/assets/figma/about/main-pizza.png')} alt="Pizza from our kitchen" loading="lazy" /><img className="about-slice" src={assetUrl("/assets/figma-11.png")} alt="" /><img className="about-fries" src={assetUrl("/assets/figma-08.png")} alt="" /></div>
  </section>
}

function Footer() {
  return <footer className="footer" id="contact">
    <div className="footer-top"><a className="brand" href="#home">pizzashop</a><a className="phone" href="tel:+79373335533">+7 (937) 333-55-33</a><div className="socials"><a href="#contact" aria-label="Instagram">◎</a><a href="#contact" aria-label="Twitter">♥</a><a href="#contact" aria-label="Facebook">f</a></div></div>
    <div className="footer-links"><div><b>Home</b><a href="#menu">To Order</a><a href="#about">About us</a><a href="#events">Events</a><a href="#menu">Menu</a></div><div><b>Events</b><a href="#events">3 Pizza 1 Free Coffee</a><a href="#events">2 Pizza for 1 Price</a><a href="#events">Kitchen Tour</a></div><div><b>Menu</b><a href="#menu">Show All</a><a href="#menu">Sea products</a><a href="#menu">Vegan</a><a href="#menu">Meat</a></div><div><b>About Us</b><a href="#about">Our History</a><a href="#about">Why We?</a></div></div>
    <div className="footer-bottom"><span>© Pizzashop</span><span>Fresh pizza, made every day.</span></div>
  </footer>
}

function App() {
  const [cart, setCart] = useState([])
  const addToCart = (pizza, quantity, size) => setCart((current) => [...current, { pizza, quantity, size }])
  const goToMenu = () => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })
  return <div className="site-shell min-h-screen">
    <div className="page-wrap mx-auto w-full max-w-[1248px] px-4 sm:px-5 lg:px-8">
      <Header cartCount={cart.length} onCart={() => window.alert(cart.length ? `Items in your cart: ${cart.length}` : 'Your cart is empty')} />
      <main><Hero onOrder={goToMenu} /><MenuSection onAdd={addToCart} /><PopularSection onAdd={addToCart} /><EventsSection /><AboutSection /></main>
      <Footer />
    </div>
  </div>
}

export default App
