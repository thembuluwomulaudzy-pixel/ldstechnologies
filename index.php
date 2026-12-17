<?php
$year = date('Y');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="LDS Technologies sells phones, laptops, gadgets and accessories, and provides networking, Starlink, repair and software engineering services.">
    <title>LDS Technologies | Gadgets, IT & Repair Experts</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
    <header class="site-header" id="top">
        <div class="announcement">
            <span>Free diagnostics on repairs</span>
            <span class="announcement-divider"></span>
            <span>Nationwide delivery available</span>
        </div>
        <nav class="navbar" aria-label="Main navigation">
            <a class="brand" href="#top" aria-label="LDS Technologies home">
                <span class="brand-mark">LDS</span>
                <span class="brand-name">LDS <small>TECHNOLOGIES</small></span>
            </a>
            <button class="menu-toggle" aria-label="Toggle menu" aria-expanded="false">
                <span></span><span></span><span></span>
            </button>
            <div class="nav-links">
                <a href="#shop">Shop</a>
                <a href="#services">Services</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
            </div>
            <div class="nav-actions">
                <button class="icon-button search-toggle" aria-label="Open product search">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 21-4.35-4.35m2.35-5.65a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"/></svg>
                </button>
                <button class="cart-button" aria-label="Open shopping cart">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20.4 7H6m4 12.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0Zm8 0a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0Z"/></svg>
                    <span class="cart-count">0</span>
                </button>
            </div>
        </nav>
        <div class="search-panel">
            <label for="product-search">Search LDS Technologies</label>
            <div class="search-field">
                <input type="search" id="product-search" placeholder="Search phones, laptops, accessories...">
                <button class="search-close" aria-label="Close search">&times;</button>
            </div>
        </div>
    </header>

    <main>
        <section class="hero">
            <div class="hero-content">
                <p class="eyebrow">Technology made human</p>
                <h1>Upgrade your world.<br><span>We’ll handle the rest.</span></h1>
                <p class="hero-copy">Premium gadgets, expert repairs, reliable networks and custom software — all from one trusted technology partner.</p>
                <div class="hero-actions">
                    <a class="button button-primary" href="#shop">Explore products</a>
                    <a class="button button-ghost" href="#services">Explore services</a>
                </div>
                <div class="hero-proof">
                    <div><strong>Fast</strong><span>Same-day support</span></div>
                    <div><strong>Trusted</strong><span>Certified expertise</span></div>
                    <div><strong>Local</strong><span>People-first service</span></div>
                </div>
            </div>
            <div class="hero-visual" aria-label="Modern laptop and smartphone">
                <div class="orb orb-one"></div>
                <div class="orb orb-two"></div>
                <div class="device laptop">
                    <div class="laptop-screen">
                        <span>LDS</span>
                        <small>Technology, elevated.</small>
                    </div>
                    <div class="laptop-base"></div>
                </div>
                <div class="device phone">
                    <div class="phone-screen">
                        <span class="phone-time">10:24</span>
                        <span class="phone-logo">LDS</span>
                    </div>
                </div>
                <div class="floating-chip chip-one">AI Ready</div>
                <div class="floating-chip chip-two">5G</div>
            </div>
        </section>

        <section class="category-strip" aria-label="Shop categories">
            <a href="#shop" data-category-link="Phones">
                <span class="category-icon">📱</span><span><strong>Phones</strong><small>Latest mobile tech</small></span>
            </a>
            <a href="#shop" data-category-link="Laptops">
                <span class="category-icon">💻</span><span><strong>Laptops</strong><small>Work & play</small></span>
            </a>
            <a href="#shop" data-category-link="Accessories">
                <span class="category-icon">🎧</span><span><strong>Accessories</strong><small>Complete your setup</small></span>
            </a>
            <a href="#services" data-category-link="Services">
                <span class="category-icon">🛠️</span><span><strong>IT Services</strong><small>Expert support</small></span>
            </a>
        </section>

        <section class="section products-section" id="shop">
            <div class="section-heading">
                <div>
                    <p class="eyebrow">Curated for you</p>
                    <h2>Discover the latest</h2>
                </div>
                <p>Choose from reliable devices and accessories selected for performance, quality and everyday value.</p>
            </div>
            <div class="filter-row">
                <div class="filters" role="group" aria-label="Filter products">
                    <button class="filter active" data-filter="All">All</button>
                    <button class="filter" data-filter="Phones">Phones</button>
                    <button class="filter" data-filter="Tablets">Tablets</button>
                    <button class="filter" data-filter="Laptops">Laptops</button>
                    <button class="filter" data-filter="Accessories">Accessories</button>
                </div>
                <span class="product-count">Loading products...</span>
            </div>
            <div class="product-grid" id="product-grid" aria-live="polite"></div>
            <div class="empty-state" id="empty-state" hidden>No products match your search.</div>
        </section>

        <section class="feature-banner">
            <div class="feature-copy">
                <p class="eyebrow light">Smart home, smarter life</p>
                <h2>Connected technology.<br>Simple living.</h2>
                <p>From high-speed networking to Starlink installation, we design reliable technology that keeps you connected wherever you are.</p>
                <a href="#contact" class="button button-light">Request a consultation</a>
            </div>
            <div class="feature-orbit">
                <span class="orbit orbit-one"></span>
                <span class="orbit orbit-two"></span>
                <span class="orbit orbit-three"></span>
                <div class="orbit-center">LDS<br><small>CONNECTED</small></div>
            </div>
        </section>

        <section class="section services-section" id="services">
            <div class="section-heading centered">
                <div>
                    <p class="eyebrow">Beyond the product</p>
                    <h2>Technology services that work for you</h2>
                </div>
                <p>Professional support from installation to custom development — delivered by people who care about the details.</p>
            </div>
            <div class="services-grid">
                <article class="service-card">
                    <span class="service-number">01</span>
                    <div class="service-icon">⌁</div>
                    <h3>Networking</h3>
                    <p>Secure wired and wireless networks, Wi-Fi coverage, routers and structured cabling for homes and businesses.</p>
                    <a href="#contact" data-service="Networking">Get a quote <span>→</span></a>
                </article>
                <article class="service-card">
                    <span class="service-number">02</span>
                    <div class="service-icon">◉</div>
                    <h3>Starlink Installation</h3>
                    <p>Professional site survey, mounting, cable routing and setup for fast, reliable satellite internet.</p>
                    <a href="#contact" data-service="Starlink Installation">Get a quote <span>→</span></a>
                </article>
                <article class="service-card">
                    <span class="service-number">03</span>
                    <div class="service-icon">⌘</div>
                    <h3>Device Repairs</h3>
                    <p>Computer and cellphone diagnostics, hardware replacement, software fixes and data recovery support.</p>
                    <a href="#contact" data-service="Device Repair">Book a repair <span>→</span></a>
                </article>
                <article class="service-card">
                    <span class="service-number">04</span>
                    <div class="service-icon">&lt;/&gt;</div>
                    <h3>Software Engineering</h3>
                    <p>Custom web applications, software solutions and programming built around your business goals.</p>
                    <a href="#contact" data-service="Software Engineering">Start a project <span>→</span></a>
                </article>
            </div>
        </section>

        <section class="about-section" id="about">
            <div class="about-visual">
                <div class="about-card">
                    <span>Since</span>
                    <strong>2025</strong>
                    <p>Building better digital experiences.</p>
                </div>
            </div>
            <div class="about-copy">
                <p class="eyebrow">Why LDS Technologies</p>
                <h2>One partner for every part of your digital life.</h2>
                <p>We believe technology should make life easier, not more complicated. That is why LDS Technologies brings quality products and dependable expertise together under one roof.</p>
                <div class="about-purpose">
                    <article>
                        <h3>Our mission</h3>
                        <p>To make technology useful, accessible, and dependable by providing quality gadgets and practical IT services that help people and businesses work, connect, and grow.</p>
                    </article>
                    <article>
                        <h3>Our vision</h3>
                        <p>To become a trusted technology partner known for reliable products, responsive service, and solutions that help our community thrive in a connected world.</p>
                    </article>
                </div>
                <ul>
                    <li><span>✓</span> Honest advice and transparent pricing</li>
                    <li><span>✓</span> Skilled technicians and careful workmanship</li>
                    <li><span>✓</span> Solutions tailored to your needs and budget</li>
                    <li><span>✓</span> Friendly support before and after the sale</li>
                </ul>
            </div>
        </section>

        <section class="contact-section" id="contact">
            <div class="contact-copy">
                <p class="eyebrow light">Let’s talk technology</p>
                <h2>Have a project or a device in mind?</h2>
                <p>Tell us what you need. Our team will respond with clear advice and a quote tailored to you.</p>
                <div class="contact-details">
                    <a href="tel:+263778672481"><span>Call</span>+263 778 672 481</a>
                    <a href="mailto:info.ldstechnologies@gmail.com"><span>Email</span>info.ldstechnologies@gmail.com</a>
                    <div><span>Hours</span>Mon–Fri · 8:00–17:00 · Sat closed · Sun · 8:00–16:00</div>
                </div>
            </div>
            <form class="contact-form" id="contact-form" action="https://formsubmit.co/info.ldstechnologies@gmail.com" method="POST">
                <input type="hidden" name="_subject" value="New LDS Technologies enquiry">
                <input type="hidden" name="_template" value="table">
                <input type="hidden" name="_next" value="https://ldstechnologies-8ywb.vercel.app/?sent=true">
                <input type="text" name="_honey" tabindex="-1" autocomplete="off" hidden>
                <div class="form-row">
                    <label>Full name<input type="text" name="name" required placeholder="Your name"></label>
                    <label>Phone number<input type="tel" name="phone" required placeholder="+263 ..."></label>
                </div>
                <label>Email address<input type="email" name="email" required placeholder="you@example.com"></label>
                <label>What can we help with?
                    <select name="service" id="service-select" required>
                        <option value="">Select a service</option>
                        <option>Product inquiry</option>
                        <option>Networking</option>
                        <option>Starlink Installation</option>
                        <option>Device Repair</option>
                        <option>Software Engineering</option>
                    </select>
                </label>
                <label>Tell us more<textarea name="message" rows="4" required placeholder="Describe your device, project or service needs..."></textarea></label>
                <button type="submit" class="button button-primary">Send inquiry</button>
                <p class="form-status" role="status"></p>
            </form>
        </section>
    </main>

    <footer>
        <div class="footer-main">
            <div class="footer-brand">
                <a class="brand brand-light" href="#top"><span class="brand-mark">LDS</span><span class="brand-name">LDS <small>TECHNOLOGIES</small></span></a>
                <p>Premium gadgets, expert services and technology solutions for everyday life.</p>
            </div>
            <div class="footer-links">
                <div><strong>Explore</strong><a href="#shop">Shop products</a><a href="#services">Our services</a><a href="#about">About us</a></div>
                <div><strong>Services</strong><a href="#services">Networking</a><a href="#services">Starlink</a><a href="#services">Repairs</a><a href="#services">Software</a></div>
                <div><strong>Support</strong><a href="#contact">Contact us</a><a href="#contact">Request a quote</a><a href="#contact">Track a repair</a></div>
            </div>
        </div>
        <div class="footer-bottom">
            <span>&copy; <?php echo $year; ?> LDS Technologies. All rights reserved.</span>
            <span>Built for a smarter tomorrow.</span>
        </div>
    </footer>

    <aside class="cart-drawer" aria-hidden="true" aria-label="Shopping cart">
        <div class="cart-header"><h2>Your cart</h2><button class="cart-close" aria-label="Close cart">&times;</button></div>
        <div class="cart-items"></div>
        <div class="cart-footer">
            <div><span>Subtotal</span><strong class="cart-total">$0.00</strong></div>
            <button class="button button-primary checkout-button">Request order</button>
            <p>We’ll confirm availability and delivery before payment.</p>
        </div>
    </aside>
    <div class="page-overlay"></div>
    <div class="toast" role="status" aria-live="polite"></div>
    <a class="whatsapp-chat" href="https://wa.me/263778672481" target="_blank" rel="noopener noreferrer" aria-label="Chat with LDS Technologies on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.8a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.3-4.9a8.4 8.4 0 1 1 16.2-3.8Z"/><path d="M9 8.4c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .5l-.5.6c-.2.2-.2.4-.1.6.4.7 1 1.3 1.7 1.7.2.1.4.1.6-.1l.6-.5c.2-.1.3-.1.5 0l1.6.7c.3.1.4.3.4.5 0 .3-.2 1-.7 1.3-.5.4-1.1.5-1.8.3-1-.3-2.2-.8-3.4-2-1.1-1.1-1.8-2.4-2-3.4-.2-.7 0-1.4.4-1.8Z"/></svg>
        <span>Chat on WhatsApp</span>
    </a>

    <script type="module" src="assets/js/main.js"></script>
</body>
</html>
