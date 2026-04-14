/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue, animate } from 'motion/react';
import VanillaTilt from 'vanilla-tilt';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
import { 
  Menu as MenuIcon, 
  X, 
  ChevronRight, 
  Star, 
  Instagram, 
  MessageCircle, 
  MapPin, 
  Phone, 
  Clock,
  ArrowUpRight,
  Quote
} from 'lucide-react';
import { useInView } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, EffectFade, Mousewheel } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import ScrollFloat from './components/ScrollFloat';
import { NAV_ITEMS, STATS, EXPERIENCES, MENU_ITEMS, ARTICLES, TESTIMONIALS } from './constants';
import { MenuItem, Article } from './types';

const Counter = ({ value, prefix = '', suffix = '' }: { value: number, prefix?: string, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000; // 2 seconds
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString(undefined, { 
        maximumFractionDigits: value % 1 === 0 ? 0 : 1,
        minimumFractionDigits: value % 1 === 0 ? 0 : 1
      })}
      {suffix}
    </span>
  );
};

const LOGO_URL = "/450276706_833929108694394_6086655254012005072_n.jpg";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.3 }
    );

    NAV_ITEMS.forEach((item) => {
      const element = document.querySelector(item.href);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-brand-nav h-[70px] md:h-[80px] flex items-center ${
        isScrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2 md:gap-3 group">
          <img 
            src={LOGO_URL} 
            alt="Pizza Tarik Logo" 
            className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover border-2 border-brand-brown/10 group-hover:border-brand-orange transition-colors"
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/450276706_833929108694394_6086655254012005072_n.jpg";
            }}
          />
          <span className="text-xl md:text-2xl font-black tracking-tight" style={{ fontFamily: 'Arial, sans-serif' }}>
            <span className="text-green-800">PIZZA</span> <span className="text-red-600">TARIK</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className={`text-sm font-medium transition-all relative py-1 ${
                activeSection === item.href ? 'text-brand-orange' : 'text-brand-brown hover:text-brand-orange'
              }`}
            >
              {item.label}
              {activeSection === item.href && (
                <motion.div 
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-white rounded-full"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
          <button className="px-6 py-2.5 bg-white text-brand-brown border border-brand-brown/10 rounded-full text-sm font-semibold hover:bg-brand-orange hover:text-white transition-all duration-300 shadow-lg shadow-brand-brown/5 flex items-center gap-2 group">
            Pesan Sekarang
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-brand-brown"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-brand-nav border-t border-brand-brown/5 overflow-hidden md:hidden shadow-xl"
          >
            <div className="flex flex-col p-8 gap-6 items-center text-center">
              {NAV_ITEMS.map((item) => (
                <a 
                  key={item.label} 
                  href={item.href}
                  className={`text-xl font-serif font-bold transition-colors relative ${
                    activeSection === item.href ? 'text-brand-orange' : 'text-brand-brown hover:text-brand-orange'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                  {activeSection === item.href && (
                    <motion.div 
                      layoutId="nav-underline-mobile"
                      className="absolute -bottom-1 left-0 right-0 h-1.5 bg-white rounded-full"
                    />
                  )}
                </a>
              ))}
              <button className="w-full py-4 bg-white text-brand-brown border border-brand-brown/10 rounded-2xl font-bold flex items-center justify-center gap-2 group shadow-lg shadow-brand-brown/5">
                Pesan Sekarang
                <ArrowUpRight size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    uniform float uProgress;
    uniform vec2 uResolution;
    uniform vec3 uColor;
    uniform float uSpread;
    varying vec2 vUv;

    float Hash(vec2 p) {
      vec3 p2 = vec3(p.xy, 1.0);
      return fract(sin(dot(p2, vec3(37.1, 61.7, 12.4))) * 3758.5453123);
    }

    float noise(in vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f *= f * (3.0 - 2.0 * f);
      return mix(
        mix(Hash(i + vec2(0.0, 0.0)), Hash(i + vec2(1.0, 0.0)), f.x),
        mix(Hash(i + vec2(0.0, 1.0)), Hash(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      v += noise(p * 1.0) * 0.5;
      v += noise(p * 2.0) * 0.25;
      v += noise(p * 4.0) * 0.125;
      return v;
    }

    void main() {
      vec2 uv = vUv;
      float aspect = uResolution.x / uResolution.y;
      vec2 centeredUv = (uv - 0.5) * vec2(aspect, 1.0);
      
      float dissolveEdge = uv.y - uProgress * 1.2;
      float noiseValue = fbm(centeredUv * 15.0);
      float d = dissolveEdge + noiseValue * uSpread;
      
      float pixelSize = 1.0 / uResolution.y;
      float alpha = 1.0 - smoothstep(-pixelSize, pixelSize, d);
      
      gl_FragColor = vec4(uColor, alpha);
    }
  `;

  useEffect(() => {
    if (!canvasRef.current || !heroRef.current) return;

    const canvas = canvasRef.current;
    const hero = heroRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
    });

    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result
        ? {
            r: parseInt(result[1], 16) / 255,
            g: parseInt(result[2], 16) / 255,
            b: parseInt(result[3], 16) / 255,
          }
        : { r: 1, g: 1, b: 1 };
    };

    const resize = () => {
      const width = hero.offsetWidth;
      const height = hero.offsetHeight;
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      if (material) {
        material.uniforms.uResolution.value.set(width, height);
      }
    };

    const rgb = hexToRgb('#FFFFFF'); // Burning from white
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uProgress: { value: 0 },
        uResolution: {
          value: new THREE.Vector2(hero.offsetWidth, hero.offsetHeight),
        },
        uColor: { value: new THREE.Vector3(rgb.r, rgb.g, rgb.b) },
        uSpread: { value: 0.8 },
      },
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    resize();
    window.addEventListener('resize', resize);

    let animationFrameId: number;
    const animateThree = () => {
      material.uniforms.uProgress.value = scrollProgress;
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animateThree);
    };
    animateThree();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, [scrollProgress]);

  useEffect(() => {
    const handleScroll = () => {
      const progress = Math.min(window.scrollY / 600, 1.2);
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen flex flex-col items-start justify-center pt-32 pb-40 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/Gemini_Generated_Image_krjvu5krjvu5krjv.png" 
          alt="Hero Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Burning Transition Canvas Overlay */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full z-40 pointer-events-none"
      />

      {/* Decorative Image in Bottom Right */}
      <motion.div 
        initial={{ x: "100%", y: "45%", rotate: 0 }}
        animate={{ x: "45%", y: "45%", rotate: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute bottom-0 right-0 z-30 w-[320px] sm:w-[500px] md:w-[700px] lg:w-[850px] pointer-events-none"
      >
        <img 
          src="/delicious-pepperoni-pizza-culinary-delight.png" 
          alt="Decorative Pizza" 
          className="w-full h-auto object-contain brightness-110 contrast-110 drop-shadow-[0_35px_60px_rgba(0,0,0,0.6)]"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 w-full max-w-7xl px-6 md:px-16 lg:px-24 text-left text-brand-brown mt-4">
        <motion.h1 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-8xl font-serif font-black mb-10 md:mb-12 leading-[1.1] text-balance"
          style={{ color: '#d7ccb1' }}
        >
          Make Your Moment <br />
          with <span className="text-brand-orange italic">Pizza Tarik</span>
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-start mb-12"
        >
          <button 
            className="glass-button bg-brand-orange/80"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              e.currentTarget.style.setProperty('--x', x + '%');
              e.currentTarget.style.setProperty('--y', y + '%');
            }}
          >
            <span className="shimmer"></span>
            <span>Pesan Sekarang</span>
          </button>
          <button 
            className="glass-button bg-black/40"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              e.currentTarget.style.setProperty('--x', x + '%');
              e.currentTarget.style.setProperty('--y', y + '%');
            }}
          >
            <span className="shimmer"></span>
            <span>Lihat Menu</span>
          </button>
        </motion.div>
      </div>

      {/* Floating Stats */}
      <div className="absolute bottom-16 left-0 right-0 z-20 hidden lg:block">
        <div className="px-6 md:px-16 lg:px-24 flex justify-start gap-8">
          {STATS.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              whileHover={{ y: -5, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
              className="glass p-6 rounded-2xl flex items-center gap-4 min-w-[220px] border border-white/10"
            >
              <span className="text-3xl">{stat.icon}</span>
              <div>
                <div className="text-2xl font-bold text-white">
                  <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TypewriterText = ({ text, delay = 0 }: { text: string, delay?: number }) => {
  const characters = text.split("");
  return (
    <>
      {characters.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.05,
            delay: delay + i * 0.015,
          }}
        >
          {char}
        </motion.span>
      ))}
    </>
  );
};

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=2000", // Balanced scroll duration
        pin: true,
        scrub: 1, // Smooth scrub
        onUpdate: (self) => {
          if (swiperRef.current && swiperRef.current.swiper) {
            const totalSlides = 3;
            // Use Math.floor to give each slide an equal 33.3% portion of the scroll distance
            let slideIndex = Math.floor(self.progress * totalSlides);
            if (slideIndex >= totalSlides) slideIndex = totalSlides - 1;
            swiperRef.current.swiper.slideTo(slideIndex);
          }
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="h-screen flex items-center justify-center pt-20 md:pt-0" style={{ backgroundColor: '#FFE53B', backgroundImage: 'linear-gradient(147deg, #FFE53B 0%, #fd3838 74%)' }}>
      <Swiper
        ref={swiperRef}
        modules={[Pagination, EffectFade]}
        spaceBetween={30}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop={false}
        allowTouchMove={false} // Disable touch/drag so it's purely scroll-driven
        pagination={{ clickable: true, el: '.blog-slider__pagination' }}
        className="blog-slider"
        onSlideChangeTransitionStart={(swiper) => {
          swiper.el.classList.add('is-transitioning');
        }}
        onSlideChangeTransitionEnd={(swiper) => {
          swiper.el.classList.remove('is-transitioning');
        }}
      >
        <SwiperSlide className="blog-slider__item">
          <div className="blog-slider__img">
            <img src="/450276706_833929108694394_6086655254012005072_n.jpg" alt="" referrerPolicy="no-referrer" />
          </div>
          <div className="blog-slider__content">
            <div className="blog-slider__title">Apa itu Pizza Tarik?</div>
            <div className="blog-slider__text">Pizza Tarik didirikan pada tahun 2023 oleh Devita A. Nurheman di bawah naungan Hungry Pizza. Sebagai pelopor Korean Long Pizza sepanjang 25 cm yang viral di Surabaya, kami menghadirkan inovasi cara makan pizza yang praktis, seru, dan ramah di kantong bagi masyarakat Indonesia.</div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="blog-slider__item">
          <div className="blog-slider__img">
            <img src="https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/6e337a0c-c534-4fce-b8da-7670f0626661_brand-image_1751441547393.jpg" alt="" referrerPolicy="no-referrer" />
          </div>
          <div className="blog-slider__content">
            <div className="blog-slider__text">Kami berkomitmen menyajikan produk berkualitas dengan jaminan HALAL dan bahan premium. Keunggulan utama kami terletak pada limpahan keju mozzarella yang bisa ditarik panjang (cheese pull), dipadukan dengan berbagai pilihan topping lezat mulai dari Beef Supreme hingga varian rasa lokal yang unik.</div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="blog-slider__item">
          <div className="blog-slider__img">
            <img src="https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/f1a7ec46-3833-4a9d-b82d-84e6ae610946_Go-Food-Merchant_20251006_140614.jpeg" alt="" referrerPolicy="no-referrer" />
          </div>
          <div className="blog-slider__content">
            <div className="blog-slider__text">Hanya dalam waktu singkat, Pizza Tarik telah berkembang pesat dengan lebih dari 40 cabang yang tersebar di Jawa Timur, Jawa Tengah, Bali, hingga Jabodetabek. Kami terus berekspansi untuk membawa sensasi makan pizza kekinian ini lebih dekat ke kota Anda.</div>
          </div>
        </SwiperSlide>
        <div className="blog-slider__pagination"></div>
      </Swiper>
    </section>
  );
};

const Experience = () => {
  return (
    <section className="py-32 bg-brand-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-serif font-black mb-6">Fasilitas & Pengalaman</h2>
          <p className="text-lg text-brand-brown/60 max-w-2xl mx-auto">
            Kami berkomitmen memberikan kenyamanan terbaik untuk setiap kunjungan Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {EXPERIENCES.map((item, i) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-brand-white p-8 md:p-10 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-500 group border border-brand-brown/5"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 bg-brand-orange/10 text-brand-orange rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-orange group-hover:text-white transition-colors duration-500">
                <item.icon size={28} className="md:w-8 md:h-8" />
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-sm md:text-base text-brand-brown/50">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface MenuCardProps {
  item: MenuItem;
  index: number;
}

const MenuCard: React.FC<MenuCardProps> = ({ item, index }) => {
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tiltRef.current) {
      VanillaTilt.init(tiltRef.current, {
        max: 15,
        speed: 300,
        easing: "cubic-bezier(.03,.98,.52,.99)",
        scale: 1.05,
      });
    }
  }, []);

  const boxClasses = ['green', 'blue', 'red'];
  const currentClass = boxClasses[index % boxClasses.length];

  return (
    <div
      ref={tiltRef}
      className={`box ${currentClass}`}
    >
      <div className="box-border" />
      <h2 className="name">{item.name}</h2>
      <a href="#" className="buy">Pesan Sekarang</a>
      <div className="circle" />
      <img className="product" src={item.image} alt={item.name} referrerPolicy="no-referrer" />
    </div>
  );
};

const Menu = () => {
  const [isLight, setIsLight] = useState(false);

  const toggleTheme = () => {
    setIsLight(!isLight);
    document.documentElement.classList.toggle('light');
  };

  return (
    <section id="menu" className="menu-section">
      <div className="flex flex-col items-center w-full">
        <button 
          onClick={toggleTheme}
          className={`mode-switch mb-8 ${isLight ? 'active' : ''}`}
          title="Switch Theme"
        >
          <svg className="moon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="36" height="36" viewBox="0 0 24 24">
            <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"></path>
          </svg>
        </button>
        
        <div className="container-3d">
          {MENU_ITEMS.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = ({ onViewAll }: { onViewAll: () => void }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const images = [
    'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1554679665-f5537f187268?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1550966842-2849a220276c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
  ];

  return (
    <section id="gallery" className="py-32 bg-checkerboard">
      <div className="max-w-7xl mx-auto px-6 bg-white/95 p-8 md:p-12 rounded-[3rem] shadow-xl">
        <div className="text-center mb-12 md:20">
          <h2 className="text-3xl md:text-6xl font-serif font-black mb-4 md:mb-6">Galeri Momen</h2>
          <p className="text-base md:text-lg text-brand-brown/60">Suasana dan keindahan di setiap sudut Pizza Tarik.</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((src, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-[2rem] overflow-hidden group shadow-md cursor-pointer"
              onClick={() => setSelectedImage(src)}
            >
              <img 
                src={src} 
                alt={`Gallery ${i}`} 
                className="w-full h-auto group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-brown/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-bold tracking-widest uppercase">Perbesar</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button 
            onClick={onViewAll}
            className="px-10 py-4 bg-brand-orange text-white rounded-full font-bold hover:bg-brand-brown transition-all shadow-xl shadow-brand-orange/20"
          >
            Lihat Lebih Banyak
          </button>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-brand-orange transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={40} />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage} 
              alt="Enlarged gallery" 
              className="max-w-full max-h-full object-contain rounded-2xl"
              onClick={(e) => e.stopPropagation()}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Articles = ({ onArticleClick }: { onArticleClick: (article: Article) => void }) => {
  return (
    <section id="articles" className="py-32 bg-checkerboard">
      <div className="max-w-7xl mx-auto px-6 bg-white/95 p-8 md:p-12 rounded-[3rem] shadow-xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:20 gap-4">
          <h2 className="text-3xl md:text-6xl font-serif font-black">Artikel Terbaru</h2>
          <button className="text-brand-orange font-bold hover:underline text-sm md:text-base">Lihat Semua Artikel</button>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {ARTICLES.map((article, i) => (
            <motion.article 
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
              onClick={() => onArticleClick(article)}
            >
              <div className="aspect-[16/10] rounded-3xl overflow-hidden mb-8 shadow-lg">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4">
                <span className="text-sm font-bold text-brand-orange uppercase tracking-widest">{article.date}</span>
                <h3 className="text-2xl font-black group-hover:text-brand-orange transition-colors leading-tight">
                  {article.title}
                </h3>
                <p className="text-brand-brown/60 leading-relaxed">
                  {article.excerpt}
                </p>
                <div className="flex items-center gap-2 text-brand-brown font-bold group-hover:gap-4 transition-all">
                  Baca Selengkapnya <ChevronRight size={18} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section id="reviews" className="py-32 bg-brand-brown text-white overflow-hidden">
      <div className="text-center mb-24 px-6">
        <h2 className="text-3xl md:text-6xl font-serif font-black mb-4 md:mb-6">Apa Kata Mereka?</h2>
        <p className="text-base md:text-lg opacity-60">Ulasan tulus dari para penikmat kuliner kami.</p>
      </div>

      <div className="relative flex overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-24 md:before:w-48 before:bg-gradient-to-r before:from-brand-brown before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-24 md:after:w-48 after:bg-gradient-to-l after:from-brand-brown after:to-transparent">
        <motion.div 
          className="flex gap-12 py-12 w-max pr-12"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 40,
              ease: "linear",
            },
          }}
        >
          {/* Duplicate testimonials for seamless loop */}
          {[...TESTIMONIALS, ...TESTIMONIALS].map((review, i) => (
            <div 
              key={`${review.id}-${i}`}
              className="relative w-[320px] md:w-[450px] bg-white p-10 pt-16 rounded-[2.5rem] shadow-2xl shrink-0 text-brand-brown"
            >
              <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                <div className="relative">
                  <img 
                    src={review.avatar} 
                    alt={review.name} 
                    className="w-20 h-20 rounded-full border-4 border-white shadow-lg object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-brand-orange text-white p-1.5 rounded-full shadow-md">
                    <Quote size={14} fill="currentColor" />
                  </div>
                </div>
              </div>

              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={18} 
                    fill={i < review.rating ? "#E67E22" : "none"} 
                    className={i < review.rating ? "text-brand-orange" : "text-brand-brown/10"} 
                  />
                ))}
              </div>
              
              <p className="text-lg italic leading-relaxed mb-8 text-center text-brand-brown/80 font-medium">
                "{review.content}"
              </p>
              
              <div className="text-center">
                <h4 className="font-black text-xl mb-1">{review.name}</h4>
                <p className="text-sm font-bold text-brand-orange uppercase tracking-widest">{review.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Ordering = () => {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <ScrollFloat
          animationDuration={1}
          ease='back.inOut(2)'
          scrollStart='center bottom+=50%'
          scrollEnd='bottom bottom-=40%'
          stagger={0.03}
          containerClassName="mb-10 md:mb-20"
          textClassName="text-brand-brown font-serif"
        >
          Pemesanan Melalui :
        </ScrollFloat>

        <div className="cards-container">
          {/* Card 1: Gofood */}
          <div className="card-item">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <img src="https://lelogama.go-jek.com/post_featured_image/menu_gofood_lebihepi.jpg" alt="Gofood" loading="lazy" />
              <p className="card-description">
                Pesan Pizza Tarik favoritmu melalui aplikasi Gofood. Cepat dan praktis!
              </p>
            </a>
          </div>

          {/* Card 2: Shopeefood */}
          <div className="card-item">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <img src="https://esb-bucket.oss-ap-southeast-5.aliyuncs.com/website-esb/article/1720494335_e0a73cf526ff6ad5112d.png" alt="Shopeefood" loading="lazy" />
              <p className="card-description">
                Nikmati promo menarik setiap hari dengan memesan melalui Shopeefood.
              </p>
            </a>
          </div>

          {/* Card 3: Grabfood */}
          <div className="card-item">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <img src="https://www.adobomagazine.com/wp-content/uploads/2023/04/GrabFood-helps-businesses-thrive-post-pandemic-hero.jpg" alt="Grabfood" loading="lazy" />
              <p className="card-description">
                Grabfood siap mengantarkan kelezatan Pizza Tarik langsung ke depan pintumu.
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Location = () => {
  const [mapUrl, setMapUrl] = useState("https://www.google.com/maps/d/u/0/embed?mid=1TjiUZER9ERKnrm_XhdJpjoWAu11Nt6c&ehbc=2E312F&noprof=1");

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          // Menambahkan parameter ll dan z untuk memusatkan peta di lokasi pengguna
          setMapUrl(`https://www.google.com/maps/d/u/0/embed?mid=1TjiUZER9ERKnrm_XhdJpjoWAu11Nt6c&ehbc=2E312F&noprof=1&ll=${latitude},${longitude}&z=13`);
        },
        (error) => {
          console.warn("Geolocation error or denied:", error);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    }
  }, []);

  return (
    <section id="location" className="py-32 bg-checkerboard">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center bg-white p-8 md:p-12 rounded-[3rem] shadow-xl">
        <h2 className="text-3xl md:text-6xl font-serif font-black mb-12 text-center">Temukan kami di lokasi terdekat</h2>
        <div className="w-full h-[500px] md:h-[700px] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl relative group">
          <div className="absolute inset-0 bg-brand-brown/10 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
          
          {/* Blocker for Google Maps 'Enlarge' button */}
          <div className="absolute top-0 right-0 w-16 h-16 bg-white z-20 flex items-center justify-center rounded-bl-2xl shadow-sm pointer-events-auto">
            <MapPin className="text-brand-orange w-6 h-6" />
          </div>

          <iframe 
            src={mapUrl} 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="transition-all duration-700"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <div className="bg-checkerboard pb-6 md:pb-10 px-4 md:px-8">
      <footer id="contact" className="text-white pt-12 md:pt-32 pb-10 rounded-[2.5rem] md:rounded-[3rem] shadow-2xl overflow-hidden relative" style={{ backgroundColor: '#de7417' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-16 mb-10 md:mb-20">
            <div className="md:col-span-2 text-center md:text-left">
              <div className="flex flex-col md:flex-row items-center gap-4 mb-6 md:mb-8">
                <img 
                  src={LOGO_URL} 
                  alt="Pizza Tarik Logo" 
                  className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover border-2 border-white/20"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "/450276706_833929108694394_6086655254012005072_n.jpg";
                  }}
                />
                <h2 className="text-2xl md:text-4xl font-black tracking-tighter" style={{ fontFamily: 'Arial, sans-serif' }}>
                  <span className="text-green-800">PIZZA</span> <span className="text-red-600">TARIK</span>
                </h2>
              </div>
              <p className="text-base md:text-xl opacity-60 max-w-md leading-relaxed mb-6 md:mb-10 mx-auto md:mx-0">
                Menghadirkan kehangatan tradisi dalam setiap hidangan. Tempat di mana kenangan rasa diciptakan.
              </p>

              <div className="flex justify-center md:justify-start gap-6">
                <a href="#" className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-orange transition-colors">
                  <Instagram size={18} className="md:w-5 md:h-5" />
                </a>
                <a href="#" className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-orange transition-colors">
                  <MessageCircle size={18} className="md:w-5 md:h-5" />
                </a>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-1 col-span-1 md:col-span-2 gap-8">
              <div className="text-left md:text-left">
                <h4 className="font-bold text-lg mb-4 md:mb-8">Navigasi</h4>
                <ul className="space-y-2 md:space-y-4 opacity-60 text-sm md:text-base">
                  {NAV_ITEMS.slice(0, 4).map(item => (
                    <li key={item.label}><a href={item.href} className="hover:text-brand-orange transition-colors">{item.label}</a></li>
                  ))}
                </ul>
              </div>

              <div className="text-left md:text-left">
                <h4 className="font-bold text-lg mb-4 md:mb-8">Bantuan</h4>
                <ul className="space-y-2 md:space-y-4 opacity-60 text-sm md:text-base">
                  <li><a href="#" className="hover:text-brand-orange transition-colors">Kebijakan Privasi</a></li>
                  <li><a href="#" className="hover:text-brand-orange transition-colors">Syarat & Ketentuan</a></li>
                  <li><a href="#" className="hover:text-brand-orange transition-colors">FAQ</a></li>
                  <li><a href="#" className="hover:text-brand-orange transition-colors">Karir</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 opacity-40 text-xs md:text-sm font-medium text-center">
            <p>© 2023 Pizza Tarik. All rights reserved.</p>
            <p>Designed with Love in Surakarta</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const ArticleView = ({ article, onBack, onArticleClick }: { article: Article; onBack: () => void; onArticleClick: (article: Article) => void }) => {
  useEffect(() => {
    // Timeout helps bypass Lenis's scroll retention during layout shift
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 50);
  }, [article]);

  const otherArticles = ARTICLES.filter(a => a.id !== article.id);

  return (
    <div className="relative min-h-screen bg-checkerboard-red pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-brand-orange font-bold hover:underline bg-white/80 px-4 py-2 rounded-full backdrop-blur-sm w-fit"
        >
          <ChevronRight className="rotate-180" size={20} /> Kembali ke Beranda
        </button>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Article */}
          <div className="flex-1 bg-white rounded-[3rem] shadow-xl overflow-hidden">
            <div className="h-[400px] md:h-[500px] w-full relative">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="p-8 md:p-16">
              <span className="text-sm font-bold text-brand-orange uppercase tracking-widest block mb-4">{article.date}</span>
              <h1 className="text-4xl md:text-6xl font-serif font-black mb-8 leading-tight">{article.title}</h1>
              
              <div className="prose prose-lg max-w-none text-brand-brown/80">
                <p className="text-xl font-medium mb-8 leading-relaxed">
                  {article.excerpt}
                </p>
                <p className="leading-relaxed whitespace-pre-line">
                  {article.content}
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-[350px] shrink-0">
            <div className="bg-white rounded-[2rem] shadow-xl p-6 md:p-8 sticky top-32 max-h-[calc(100vh-8rem)] overflow-y-auto">
              <h3 className="text-2xl font-black font-serif mb-6 border-b-2 border-brand-orange/20 pb-4 sticky top-0 bg-white z-10">Artikel Lainnya</h3>
              <div className="space-y-6">
                {otherArticles.map((other) => (
                  <div 
                    key={other.id} 
                    className="group cursor-pointer flex flex-col gap-3"
                    onClick={() => onArticleClick(other)}
                  >
                    <div className="aspect-video rounded-xl overflow-hidden">
                      <img 
                        src={other.image} 
                        alt={other.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg leading-tight group-hover:text-brand-orange transition-colors line-clamp-2">
                        {other.title}
                      </h4>
                      <span className="text-xs font-bold text-brand-orange/70 uppercase tracking-wider mt-2 block">
                        {other.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const GalleryView = ({ onBack }: { onBack: () => void }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  useEffect(() => {
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 50);
  }, []);

  const allImages = [
    'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1554679665-f5537f187268?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1550966842-2849a220276c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
  ];

  return (
    <div className="relative min-h-screen bg-checkerboard-red pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-brand-orange font-bold hover:underline bg-white/80 px-4 py-2 rounded-full backdrop-blur-sm w-fit"
        >
          <ChevronRight className="rotate-180" size={20} /> Kembali ke Beranda
        </button>
        
        <div className="bg-white rounded-[3rem] shadow-xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-serif font-black mb-4">Galeri Lengkap</h1>
            <p className="text-lg text-brand-brown/60">Koleksi momen terbaik di Pizza Tarik.</p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {allImages.map((src, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 10) * 0.1 }}
                className="relative rounded-2xl overflow-hidden group shadow-md cursor-pointer"
                onClick={() => setSelectedImage(src)}
              >
                <img 
                  src={src} 
                  alt={`Gallery ${i}`} 
                  className="w-full h-auto group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-brown/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-bold tracking-widest uppercase">Perbesar</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-brand-orange transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={40} />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage} 
              alt="Enlarged gallery" 
              className="max-w-full max-h-full object-contain rounded-2xl"
              onClick={(e) => e.stopPropagation()}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [showGalleryPage, setShowGalleryPage] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  if (selectedArticle) {
    return (
      <>
        <Navbar />
        <ArticleView 
          article={selectedArticle} 
          onBack={() => setSelectedArticle(null)} 
          onArticleClick={setSelectedArticle}
        />
        
        {/* Scroll to top indicator */}
        <motion.div 
          className="fixed bottom-0 left-0 right-0 h-1 bg-brand-orange z-[60] origin-left"
          style={{ scaleX }}
        />
      </>
    );
  }

  if (showGalleryPage) {
    return (
      <>
        <Navbar />
        <GalleryView onBack={() => setShowGalleryPage(false)} />
        
        {/* Scroll to top indicator */}
        <motion.div 
          className="fixed bottom-0 left-0 right-0 h-1 bg-brand-orange z-[60] origin-left"
          style={{ scaleX }}
        />
      </>
    );
  }

  return (
    <div className="relative min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Menu />
      <Gallery onViewAll={() => setShowGalleryPage(true)} />
      <Articles onArticleClick={setSelectedArticle} />
      <Testimonials />
      <Ordering />
      <Location />
      <Footer />
      
      {/* Scroll to top indicator */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 h-1 bg-brand-orange z-[60] origin-left"
        style={{ scaleX }}
      />
    </div>
  );
}
