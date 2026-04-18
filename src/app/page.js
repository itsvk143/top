'use client'
import { useState } from 'react'
import Image from 'next/image'

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* ── NAVBAR ── */}
      <nav className="navbar">
        <div className="navbar-logo">
          <div>
            <span>Twist on Pave</span>
            <span className="sub">Top Caterers</span>
          </div>
        </div>
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
          <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
          <li><a href="#specialties" onClick={() => setMenuOpen(false)}>Specialties</a></li>
          <li><a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a></li>
          <li><a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)} className="nav-cta">Book Tasting</a></li>
        </ul>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </nav>

      {/* ── HERO ── */}
      <section className="hero" id="home">
        <div className="hero-particles" />
        <div className="hero-glow" />
        <div className="hero-inner">
          <div className="hero-badge">🙏 Welcomes You to a World of Flavours</div>
          <p className="hero-welcome">✦ Premium Catering Since 15+ Years ✦</p>
          <h1 className="hero-title">
            <span className="twist">Twist</span> on{' '}
            <span className="pave">Pave</span>
          </h1>
          <p className="hero-subtitle">Top Caterers</p>
          <p className="hero-tagline">
            We Deal With <strong>All Types of Catering Orders</strong><br />
            Khandagiri, Bhubaneswar
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn-primary">🍽️ Book Your Tasting</a>
            <a href="tel:8328808400" className="btn-outline">📞 8328808400</a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><div className="num">15+</div><div className="label">Years Experience</div></div>
            <div className="hero-stat"><div className="num">500+</div><div className="label">Events Managed</div></div>
            <div className="hero-stat"><div className="num">4</div><div className="label">Cuisine Styles</div></div>
            <div className="hero-stat"><div className="num">5★</div><div className="label">FSSAI Certified</div></div>
          </div>
        </div>
        <div className="hero-img-wrapper">
          <Image src="/catering_hero.png" alt="Twist on Pave Top Caterers" width={420} height={500} style={{objectFit:'cover'}} />
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="about" id="about">
        <div className="about-grid">
          <div className="about-img">
            <Image src="/catering_hero.png" alt="Our catering service" width={600} height={420} style={{objectFit:'cover', width:'100%', height:'420px'}} />
            <div className="about-img-badge">
              <span className="big">15+</span>
              <span className="small">Years of Excellence</span>
            </div>
          </div>
          <div className="about-content">
            <span className="section-tag">🍴 Who We Are</span>
            <h2 className="section-title">About Our <span>Catering Service</span></h2>
            <div className="divider" />
            <p>We are a <strong style={{color:'var(--gold-light)'}}>Bhubaneswar-based catering service</strong> specializing in high-quality and hygienic food for weddings, parties, and corporate events.</p>
            <p>Located at Khandagiri, Bhubaneswar, we bring decades of culinary expertise to your celebration. Our team of experienced chefs and service professionals ensure every event is a memorable dining experience.</p>
            <p>From traditional Odia feasts to elaborate multi-cuisine spreads, we customize every menu to match your taste, culture, and occasion.</p>
            <div className="experience-grid">
              <div className="exp-card"><div className="num">15+</div><div className="txt">Years Experience</div></div>
              <div className="exp-card"><div className="num">500+</div><div className="txt">Events Managed</div></div>
              <div className="exp-card"><div className="num">100%</div><div className="txt">Hygienic Food</div></div>
              <div className="exp-card"><div className="num">4+</div><div className="txt">Cuisine Types</div></div>
            </div>
            <div className="fssai-badge">
              🛡️ FSSAI Certified &nbsp;|&nbsp; <span>NO - 12017033000013</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="services" id="services">
        <div className="text-center">
          <span className="section-tag">⭐ What We Offer</span>
          <h2 className="section-title">Our <span>Services</span></h2>
          <div className="divider center" />
          <p className="section-sub" style={{margin:'0 auto'}}>From intimate gatherings to grand celebrations, we bring passion and perfection to every plate we serve.</p>
        </div>
        <div className="services-grid">
          {[
            { icon: '💍', title: 'Wedding Catering', desc: 'Make your special day unforgettable with our lavish wedding menus. From traditional Odia thalis to multi-cuisine buffets, we handle everything.' },
            { icon: '🎂', title: 'Birthday Parties', desc: 'Celebrate life\'s milestones with our vibrant birthday party catering. Fun, delicious, and perfectly presented for all age groups.' },
            { icon: '🤝', title: 'Corporate Events', desc: 'Professional, timely, and impressive catering for conferences, seminars, product launches, and corporate gatherings.' },
            { icon: '🌿', title: 'Outdoor Catering', desc: 'Our mobile catering team brings restaurant-quality food to any outdoor venue — from gardens to farmhouses.' },
            { icon: '🍽️', title: 'Buffet Service', desc: 'Elegant buffet spreads or traditional plate service — we customize the format to suit your event and guest count.' },
            { icon: '✅', title: 'Custom Menu Planning', desc: 'Veg & Non-Veg packages available. We tailor every menu to your preferences, dietary needs, and budget.' },
          ].map((s, i) => (
            <div className="service-card" key={i}>
              <span className="service-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="service-check">✓ Available for all occasions</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SPECIALTIES ── */}
      <section className="specialties" id="specialties">
        <div className="text-center">
          <span className="section-tag">👨‍🍳 Our Cuisines</span>
          <h2 className="section-title">Our <span>Specialties</span></h2>
          <div className="divider center" />
          <p className="section-sub" style={{margin:'0 auto'}}>Authentic flavors crafted with love — from the heart of Odisha to the kitchens of India and beyond.</p>
        </div>
        <div className="spec-cards" style={{marginTop:'2.5rem'}}>
          {[
            { img: '/odia_thali.png', title: 'Odia Cuisine', desc: 'Authentic Pakhala, Dalma, Machha Jhola & traditional thalis' },
            { img: '/north_indian_spread.png', title: 'North Indian', desc: 'Butter Chicken, Dal Makhani, Naan, Biryani & rich gravies' },
            { img: '/birthday_catering.png', title: 'Chinese & Tandoor', desc: 'Indo-Chinese fusion, tandoori starters & party snacks' },
            { img: '/wedding_catering.png', title: 'Veg & Non-Veg', desc: 'Separate Veg & Non-Veg packages with premium ingredients' },
          ].map((c, i) => (
            <div className="spec-card" key={i}>
              <Image src={c.img} alt={c.title} width={400} height={220} style={{objectFit:'cover', width:'100%', height:'220px'}} />
              <div className="spec-card-label">
                <h4>{c.title}</h4>
                <p>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Signature Dishes */}
        <div style={{maxWidth:'1200px', margin:'4rem auto 0'}}>
          <h3 className="section-title text-center" style={{fontSize:'1.8rem', marginBottom:'0.5rem'}}>Signature <span>Dishes</span></h3>
          <div className="divider center" />
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:'1rem', marginTop:'2rem'}}>
            {[
              { name: 'Curated Thali Selection', tag: 'Chef\'s Special' },
              { name: 'Chicken Curry', tag: 'Rich & Velvety' },
              { name: 'Punjabi Malai Kofta', tag: 'Savory Kofta Pearls' },
              { name: 'Bengali Fish Fry', tag: 'Over Basmati Rice' },
              { name: 'Gourmet Feast Platter', tag: 'Keema & Kebabs' },
              { name: 'Sambhar-Style Stew', tag: 'South Indian Style' },
            ].map((d, i) => (
              <div key={i} style={{background:'rgba(255,255,255,0.05)', border:'1px solid rgba(212,160,23,0.2)', borderRadius:'12px', padding:'1rem', textAlign:'center', transition:'all 0.3s'}}
                onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(212,160,23,0.5)'; e.currentTarget.style.transform='translateY(-4px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(212,160,23,0.2)'; e.currentTarget.style.transform='translateY(0)'; }}>
                <div style={{fontSize:'1.8rem', marginBottom:'0.5rem'}}>🍛</div>
                <div style={{fontFamily:'var(--font-heading)', color:'var(--gold-light)', fontSize:'0.95rem', marginBottom:'0.2rem'}}>{d.name}</div>
                <div style={{fontSize:'0.75rem', color:'var(--text-muted)'}}>{d.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MENU ── */}
      <section className="menu" id="menu">
        <div className="text-center">
          <span className="section-tag">📋 Curated Menu</span>
          <h2 className="section-title">Our <span>Menu</span></h2>
          <div className="divider center" />
          <p className="section-sub" style={{margin:'0 auto'}}>A thoughtfully curated menu for every course — from sizzling starters to sweet endings.</p>
        </div>
        <div className="menu-sections">
          <div className="menu-section">
            <div className="menu-section-header"><h3>🥗 Starters & Chinese</h3></div>
            <div className="menu-section-body">
              {['Paneer Tikka', 'Chicken Seekh Kebab', 'Veg Spring Rolls', 'Chilli Chicken', 'Manchurian', 'Crispy Corn', 'Fish Fry', 'Samosa & Chaat'].map(item => (
                <div className="menu-item" key={item}>{item}</div>
              ))}
            </div>
          </div>
          <div className="menu-section">
            <div className="menu-section-header"><h3>🍛 Main Course</h3></div>
            <div className="menu-section-body">
              {['Chicken Butter Masala', 'Dal Makhani', 'Paneer Tikka Masala', 'Veg Biryani', 'Mutton Curry', 'Fish Curry', 'Jeera Rice', 'Garlic Naan'].map(item => (
                <div className="menu-item" key={item}>{item}</div>
              ))}
            </div>
          </div>
          <div className="menu-section">
            <div className="menu-section-header"><h3>🍮 Desserts</h3></div>
            <div className="menu-section-body">
              {['Gulab Jamun', 'Rasgulla', 'Halwa', 'Kheer', 'Ice Cream', 'Rasmalai', 'Gajar Halwa', 'Chocolate Lava Cake'].map(item => (
                <div className="menu-item" key={item}>{item}</div>
              ))}
            </div>
          </div>
          <div className="menu-section">
            <div className="menu-section-header"><h3>🥤 Beverages</h3></div>
            <div className="menu-section-body">
              {['Mango Lassi', 'Masala Chai', 'Fresh Lime Water', 'Watermelon Juice', 'Coconut Water', 'Cold Coffee', 'Buttermilk', 'Shikanji'].map(item => (
                <div className="menu-item" key={item}>{item}</div>
              ))}
            </div>
          </div>
        </div>
        <div className="menu-note">
          <p>🌱 <strong>Veg & Non-Veg Packages Available</strong> &nbsp;|&nbsp; 🍽️ <strong>Custom Menu Options Available</strong><br />
          <span style={{fontSize:'0.85rem', color:'var(--text-muted)'}}>Contact us to plan your perfect menu tailored to your event and budget.</span></p>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="gallery" id="gallery">
        <div className="text-center">
          <span className="section-tag">📸 Gallery</span>
          <h2 className="section-title">Our <span>Events</span></h2>
          <div className="divider center" />
        </div>
        <div className="gallery-grid">
          <div className="gallery-item">
            <Image src="/wedding_catering.png" alt="Wedding catering" width={800} height={320} style={{objectFit:'cover', width:'100%', height:'320px'}} />
          </div>
          <div className="gallery-item">
            <Image src="/catering_hero.png" alt="Our setup" width={400} height={240} style={{objectFit:'cover', width:'100%', height:'240px'}} />
          </div>
          <div className="gallery-item">
            <Image src="/birthday_catering.png" alt="Birthday catering" width={400} height={240} style={{objectFit:'cover', width:'100%', height:'240px'}} />
          </div>
          <div className="gallery-item">
            <Image src="/corporate_event.png" alt="Corporate catering" width={400} height={240} style={{objectFit:'cover', width:'100%', height:'240px'}} />
          </div>
          <div className="gallery-item">
            <Image src="/north_indian_spread.png" alt="North Indian cuisine" width={400} height={240} style={{objectFit:'cover', width:'100%', height:'240px'}} />
          </div>
          <div className="gallery-item">
            <Image src="/odia_thali.png" alt="Odia thali" width={400} height={240} style={{objectFit:'cover', width:'100%', height:'240px'}} />
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section className="contact" id="contact">
        <div className="text-center">
          <span className="section-tag">📞 Get In Touch</span>
          <h2 className="section-title">Book Your <span>Tasting</span></h2>
          <div className="divider center" />
          <p className="section-sub" style={{margin:'0 auto'}}>Ready to make your event unforgettable? Contact us today and let's plan your perfect menu together.</p>
        </div>
        <div className="contact-wrapper">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <h4>Location</h4>
                <p>Khandagiri, Bhubaneswar</p>
                <p style={{fontSize:'0.82rem', color:'var(--text-muted)'}}>Odisha, India</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div>
                <h4>Phone</h4>
                <a href="tel:8328808400">8328808400</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <div>
                <h4>Email</h4>
                <a href="mailto:krutisundarmohanty4@gmail.com">krutisundarmohanty4@gmail.com</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">🛡️</div>
              <div>
                <h4>FSSAI License</h4>
                <p>NO - 12017033000013</p>
              </div>
            </div>
            <div style={{background:'rgba(255,255,255,0.04)', border:'1px solid rgba(212,160,23,0.2)', borderRadius:'16px', padding:'1.5rem', marginTop:'1rem'}}>
              <p style={{color:'var(--gold-light)', fontFamily:'var(--font-heading)', fontSize:'1.1rem', marginBottom:'0.5rem'}}>Why Choose Us?</p>
              <ul style={{listStyle:'none', paddingLeft:'0'}}>
                {['15+ Years of Experience', '500+ Successful Events', 'Hygienic & FSSAI Certified', 'Odia, North Indian, Chinese Cuisines', 'Veg & Non-Veg Options', 'Custom Menu Planning'].map(item => (
                  <li key={item} style={{color:'var(--text-light)', fontSize:'0.88rem', padding:'0.35rem 0', borderBottom:'1px solid rgba(255,255,255,0.05)', display:'flex', gap:'0.5rem', alignItems:'center'}}>
                    <span style={{color:'var(--gold)'}}>✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="contact-form">
            <h3>🍽️ Send Us a Message</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input id="name" type="text" placeholder="Full name" />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input id="phone" type="tel" placeholder="Mobile number" />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input id="email" type="email" placeholder="your@email.com" />
            </div>
            <div className="form-group">
              <label htmlFor="event">Event Type</label>
              <select id="event">
                <option value="">Select event type</option>
                <option>Wedding Catering</option>
                <option>Birthday Party</option>
                <option>Corporate Event</option>
                <option>Outdoor Catering</option>
                <option>Buffet / Plate Service</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Event Date</label>
                <input id="date" type="date" />
              </div>
              <div className="form-group">
                <label htmlFor="guests">No. of Guests</label>
                <input id="guests" type="number" placeholder="e.g. 200" />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="message">Special Requirements</label>
              <textarea id="message" placeholder="Tell us about your event, dietary preferences, budget..." />
            </div>
            <a href={`mailto:krutisundarmohanty4@gmail.com?subject=Catering Enquiry`} className="btn-primary" style={{width:'100%', justifyContent:'center', marginTop:'0.5rem'}}>
              📨 Send Enquiry
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="logo">Twist on Pave</div>
            <div className="tagline">Top Caterers</div>
            <p>Bhubaneswar's premier catering service. Delivering exceptional flavors and unforgettable dining experiences for over 15 years.</p>
            <div style={{marginTop:'1rem', fontSize:'0.78rem', color:'var(--gold)', border:'1px solid rgba(212,160,23,0.3)', display:'inline-block', padding:'0.4rem 0.8rem', borderRadius:'6px'}}>
              🛡️ FSSAI NO - 12017033000013
            </div>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              {[['#about','About Us'],['#services','Services'],['#specialties','Specialties'],['#menu','Menu'],['#gallery','Gallery'],['#contact','Contact']].map(([href, label]) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              {['Wedding Catering','Birthday Parties','Corporate Events','Outdoor Catering','Buffet Service','Custom Menu'].map(s => (
                <li key={s}><a href="#services">{s}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Contact</h4>
            <p>📍 Khandagiri, Bhubaneswar</p>
            <p>📞 <a href="tel:8328808400">8328808400</a></p>
            <p>✉️ <a href="mailto:krutisundarmohanty4@gmail.com">krutisundarmohanty4@gmail.com</a></p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 <span>Twist on Pave Top Caterers</span>. All rights reserved. | Khandagiri, Bhubaneswar</p>
        </div>
      </footer>

      {/* WhatsApp floating button */}
      <a href="https://wa.me/918328808400?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20catering%20services." className="float-btn" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        💬
      </a>
    </>
  )
}