import { useMemo, useState } from 'react'
import {
  Search, ShoppingBag, UserRound, Menu, X, Moon, Sun, Globe2, ArrowLeft,
  Laptop, Smartphone, Headphones, Watch, Shirt, House,
  Code2, AppWindow, Download, Sparkles, ShieldCheck, Truck, Headset,
  Heart, Star, Plus, ShoppingCart, ArrowUpLeft
} from 'lucide-react'

type Product = { id: number; title: string; category: string; price: string; old?: string; tag?: string; image: string; rating: string }
const products: Product[] = [
  { id: 1, title: 'لپ‌تاپ سبک و قدرتمند', category: 'الکترونیک', price: '$649', old: '$729', tag: 'پیشنهاد ویژه', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=85', rating: '4.9' },
  { id: 2, title: 'هدفون بی‌سیم نویزکنسلینگ', category: 'الکترونیک', price: '$89', tag: 'پرفروش', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=85', rating: '4.8' },
  { id: 3, title: 'ساعت هوشمند روزمره', category: 'الکترونیک', price: '$119', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=85', rating: '4.7' },
  { id: 4, title: 'کوله‌پشتی مینیمال', category: 'سبک زندگی', price: '$42', old: '$55', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=85', rating: '4.6' },
]
const categories = [
  { name: 'موبایل و تبلت', icon: Smartphone, color: 'mint' },
  { name: 'لپ‌تاپ و کامپیوتر', icon: Laptop, color: 'blue' },
  { name: 'صوتی و تصویری', icon: Headphones, color: 'purple' },
  { name: 'پوشاک و مد', icon: Shirt, color: 'pink' },
  { name: 'خانه و زندگی', icon: House, color: 'sand' },
  { name: 'ساعت و گجت', icon: Watch, color: 'orange' },
]
const services = [
  { title: 'طراحی وب‌سایت', desc: 'از وب‌سایت شخصی تا فروشگاه آنلاین حرفه‌ای', icon: Code2, label: 'شروع از مشاوره' },
  { title: 'توسعه اپلیکیشن', desc: 'اپلیکیشن اندروید و تجربه‌های دیجیتال اختصاصی', icon: AppWindow, label: 'ثبت درخواست پروژه' },
  { title: 'محصولات دیجیتال', desc: 'قالب‌ها، فایل‌ها و ابزارهای کاربردی', icon: Download, label: 'مشاهده محصولات' },
]

export default function App() {
  const [dark, setDark] = useState(true)
  const [lang, setLang] = useState<'fa' | 'en'>('fa')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState<number[]>([])
  const [category, setCategory] = useState('همه')
  const [notice, setNotice] = useState('')
  const isFa = lang === 'fa'
  const shownProducts = useMemo(() => products.filter(p =>
    (category === 'همه' || p.category === category) &&
    (p.title.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()))
  ), [category, search])

  const addToCart = (id: number) => {
    setCart(prev => [...prev, id])
    setNotice(isFa ? 'محصول به سبد خرید اضافه شد.' : 'Product added to cart.')
    window.setTimeout(() => setNotice(''), 2200)
  }

  return (
    <div className={dark ? 'app dark' : 'app light'} dir={isFa ? 'rtl' : 'ltr'}>
      <div className="announcement">
        <Sparkles size={14} /> {isFa ? 'به ASM خوش آمدید؛ یک پلتفرم، فرصت‌های بی‌پایان' : 'Welcome to ASM — One platform, endless possibilities'}
      </div>
      <header className="header">
        <div className="container nav-wrap">
          <a className="brand" href="#" aria-label="ASM home">
            <span className="brand-mark">A<span>S</span>M</span>
            <span className="brand-caption">MARKETPLACE</span>
          </a>
          <nav className={mobileOpen ? 'nav-links open' : 'nav-links'}>
            <a href="#market">{isFa ? 'فروشگاه' : 'Marketplace'}</a>
            <a href="#services">{isFa ? 'خدمات دیجیتال' : 'Digital services'}</a>
            <a href="#categories">{isFa ? 'دسته‌بندی‌ها' : 'Categories'}</a>
            <a href="#about">{isFa ? 'درباره ASM' : 'About ASM'}</a>
          </nav>
          <div className="nav-actions">
            <button className="icon-btn" onClick={() => setLang(isFa ? 'en' : 'fa')} title="Language"><Globe2 size={18}/><span className="lang-label">{isFa ? 'EN' : 'FA'}</span></button>
            <button className="icon-btn" onClick={() => setDark(!dark)} title="Theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
            <button className="icon-btn account" title="Account"><UserRound size={18}/></button>
            <button className="cart-btn" onClick={() => setNotice(isFa ? `تعداد کالاهای سبد: ${cart.length}` : `Cart items: ${cart.length}`)}><ShoppingBag size={18}/><span>{cart.length}</span></button>
            <button className="mobile-menu icon-btn" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"/> {isFa ? 'بازارگاه هوشمند چندمنظوره' : 'A smarter all-in-one marketplace'}</div>
            <h1>{isFa ? <>هر آنچه نیاز داری،<br/><em>در یک مقصد.</em></> : <>Everything you need,<br/><em>in one destination.</em></>}</h1>
            <p>{isFa ? 'از تازه‌ترین محصولات دیجیتال و کالاهای روزمره تا خدمات تخصصی طراحی سایت و اپلیکیشن؛ همه در تجربه‌ای یکپارچه.' : 'Discover products, digital goods and expert web & app services in one seamless experience.'}</p>
            <div className="hero-buttons">
              <a className="btn primary" href="#market">{isFa ? 'شروع خرید' : 'Explore marketplace'} <ArrowLeft size={17}/></a>
              <a className="btn secondary" href="#services">{isFa ? 'مشاهده خدمات' : 'Explore services'}</a>
            </div>
            <div className="trust-row"><span><ShieldCheck size={16}/>{isFa ? 'خرید امن' : 'Secure shopping'}</span><span><Truck size={16}/>{isFa ? 'ارسال قابل پیگیری' : 'Trackable delivery'}</span><span><Headset size={16}/>{isFa ? 'پشتیبانی همراه' : 'Helpful support'}</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-glow"/>
            <div className="hero-image"><img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=85" alt="Technology and shopping" onError={e => { (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=85' }}/></div>
            <div className="float-card float-top"><span className="float-icon"><Sparkles size={17}/></span><span><b>{isFa ? 'انتخاب هوشمند' : 'Smart discovery'}</b><small>{isFa ? 'کالا و خدمات در کنار هم' : 'Products & services together'}</small></span></div>
            <div className="float-card float-bottom"><span className="float-number">{cart.length.toString().padStart(2,'0')}</span><span><b>{isFa ? 'سبد خرید شما' : 'Your cart'}</b><small>{isFa ? 'آماده برای ادامه' : 'Ready when you are'}</small></span></div>
            <div className="hero-stamp">ASM<br/><small>MARKET</small></div>
          </div>
        </section>

        <section className="stats container">
          <div><strong>01</strong><span>{isFa ? 'یک بازارگاه یکپارچه' : 'Unified marketplace'}</span></div>
          <div><strong>02</strong><span>{isFa ? 'کالا و خدمات دیجیتال' : 'Goods & digital services'}</span></div>
          <div><strong>03</strong><span>{isFa ? 'تجربه ساده و مدرن' : 'Simple modern experience'}</span></div>
        </section>

        <section className="section container" id="categories">
          <div className="section-head"><div><span className="kicker">{isFa ? 'کاوش در بازار' : 'EXPLORE THE MARKET'}</span><h2>{isFa ? 'از کجا شروع کنیم؟' : 'Where would you like to start?'}</h2></div><a className="text-link" href="#market">{isFa ? 'همه دسته‌ها' : 'All categories'} <ArrowUpLeft size={16}/></a></div>
          <div className="category-grid">
            {categories.map(({name, icon: Icon, color}) => <button key={name} className="category-card" onClick={() => {setCategory(name.includes('لپ') || name.includes('موبایل') || name.includes('صوتی') || name.includes('ساعت') ? 'الکترونیک' : 'سبک زندگی'); document.getElementById('market')?.scrollIntoView({behavior:'smooth'})}}>
              <span className={`category-icon ${color}`}><Icon size={23}/></span><b>{isFa ? name : ({'موبایل و تبلت':'Phones & tablets','لپ‌تاپ و کامپیوتر':'Computers','صوتی و تصویری':'Audio','پوشاک و مد':'Fashion','خانه و زندگی':'Home & living','ساعت و گجت':'Wearables'} as Record<string,string>)[name]}</b><ArrowLeft size={15} className="category-arrow"/>
            </button>)}
          </div>
        </section>

        <section className="section products-section" id="market">
          <div className="container">
            <div className="section-head"><div><span className="kicker">{isFa ? 'منتخب ASM' : 'CURATED BY ASM'}</span><h2>{isFa ? 'محصولات پیشنهادی' : 'Featured products'}</h2><p className="section-sub">{isFa ? 'چیزهای کاربردی، انتخاب‌شده برای تجربه بهتر.' : 'Useful finds, selected for a better everyday experience.'}</p></div><a className="text-link" href="#market">{isFa ? 'مشاهده همه' : 'View all'} <ArrowUpLeft size={16}/></a></div>
            <div className="filter-row">
              <div className="chips">{['همه','الکترونیک','سبک زندگی'].map(c => <button key={c} className={category === c ? 'chip active' : 'chip'} onClick={() => setCategory(c)}>{isFa ? c : c === 'همه' ? 'All' : c === 'الکترونیک' ? 'Electronics' : 'Lifestyle'}</button>)}</div>
              <label className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder={isFa ? 'جستجوی محصول...' : 'Search products...'}/></label>
            </div>
            <div className="product-grid">
              {shownProducts.map(p => <article className="product-card" key={p.id}>
                <div className="product-image"><img src={p.image} alt={p.title} loading="lazy"/>{p.tag && <span className="product-tag">{p.tag}</span>}<button className="heart-btn" aria-label="Add to wishlist"><Heart size={17}/></button></div>
                <div className="product-info"><div className="product-meta"><span>{p.category}</span><span><Star size={13} fill="currentColor"/> {p.rating}</span></div><h3>{isFa ? p.title : ['Lightweight performance laptop','Wireless noise-cancelling headphones','Everyday smart watch','Minimal backpack'][p.id-1]}</h3><div className="price-row"><div><strong>{p.price}</strong>{p.old && <del>{p.old}</del>}</div><button className="add-btn" onClick={() => addToCart(p.id)} aria-label="Add to cart"><Plus size={18}/></button></div></div>
              </article>)}
              {shownProducts.length === 0 && <div className="empty-state">{isFa ? 'محصولی با این مشخصات پیدا نشد.' : 'No matching products found.'}</div>}
            </div>
          </div>
        </section>

        <section className="section container" id="services">
          <div className="section-head"><div><span className="kicker">{isFa ? 'فراتر از خرید' : 'MORE THAN SHOPPING'}</span><h2>{isFa ? 'ایده‌ات را به محصول دیجیتال تبدیل کن' : 'Turn your idea into a digital product'}</h2><p className="section-sub">{isFa ? 'برای رشد کسب‌وکارت، از طراحی تا توسعه در کنار تو هستیم.' : 'From concept to launch, get the digital services your business needs.'}</p></div></div>
          <div className="service-grid">{services.map(({title,desc,icon:Icon,label},i) => <article className="service-card" key={title}><div className="service-icon"><Icon size={23}/></div><span className="service-index">0{i+1}</span><h3>{title}</h3><p>{desc}</p><a href="mailto:hello@asm-market.example">{label} <ArrowLeft size={15}/></a></article>)}</div>
        </section>

        <section className="seller-banner container">
          <div><span className="kicker">{isFa ? 'به خانواده ASM بپیوند' : 'GROW WITH ASM'}</span><h2>{isFa ? 'فروشنده‌ای؟ جای تو اینجاست.' : 'Are you a seller? You belong here.'}</h2><p>{isFa ? 'فروشگاهت را بساز، محصولاتت را معرفی کن و به مشتریان بیشتری دسترسی پیدا کن.' : 'Create your store, showcase your products and reach more customers.'}</p><a className="btn primary" href="mailto:partners@asm-market.example">{isFa ? 'درخواست همکاری' : 'Become a partner'} <ArrowLeft size={17}/></a></div>
          <div className="seller-art"><div className="seller-circle"><ShoppingCart size={52}/></div><span className="seller-spark">✦</span></div>
        </section>

        <section className="benefits container" id="about">
          <div><ShieldCheck/><b>{isFa ? 'تجربه قابل اعتماد' : 'A trusted experience'}</b><span>{isFa ? 'شفافیت در اطلاعات و سفارش‌ها' : 'Clear product and order information'}</span></div>
          <div><Truck/><b>{isFa ? 'خرید و پیگیری آسان' : 'Easy order tracking'}</b><span>{isFa ? 'جزئیات سفارش در یک حساب' : 'Order details in one account'}</span></div>
          <div><Headset/><b>{isFa ? 'پشتیبانی انسانی' : 'Human support'}</b><span>{isFa ? 'راه ارتباط روشن با تیم ASM' : 'A clear way to reach ASM'}</span></div>
        </section>
      </main>

      <footer className="footer"><div className="container footer-inner"><div><a className="brand footer-brand" href="#"><span className="brand-mark">A<span>S</span>M</span><span className="brand-caption">MARKETPLACE</span></a><p>{isFa ? 'یک پلتفرم، فرصت‌های بی‌پایان.' : 'One platform. Endless possibilities.'}</p></div><div className="footer-links"><a href="#market">{isFa ? 'فروشگاه' : 'Marketplace'}</a><a href="#services">{isFa ? 'خدمات' : 'Services'}</a><a href="#about">{isFa ? 'درباره ما' : 'About'}</a></div><span className="copyright">© 2026 ASM. All rights reserved.</span></div></footer>
      {notice && <div className="toast">{notice}</div>}
    </div>
  )
}