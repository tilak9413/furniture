'use client';

import React, { useRef, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import image1 from '../../public/unnamed.jpg'

import { Autoplay, Pagination, EffectFade, Navigation } from 'swiper/modules';

const sliderData = [
  {
    id: 1,
    icon: (
      <svg width="40" height="40" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 25L25 10L40 25L25 40L10 25Z" stroke="#e2ad1a" strokeWidth="2"/>
        <circle cx="25" cy="25" r="5" fill="#e2ad1a"/>
      </svg>
    ),
    headlinePart1: "Precision",
    headlineHighlight: "Steel Craftsmanship",
    headlinePart2: "for Modern Homes",
    description: "Experience the perfect blend of industrial strength and contemporary elegance. Our steel furniture is precision-engineered to last a lifetime while adding a sophisticated, modern touch to your living space.",
    // Using the image of the worker grinding/finishing the steel cabinet
    image: 'https://lh3.googleusercontent.com/rd-gg-dl/ABS2GSkjMhpwBf6s4AHXvAzqznAVTjhVPQZHacMNOwoi-tpemZMjMCt_azy3BL67e36Wr7WYelz6T51t4PDdmMqh5eAXIHUqx3IbRsyaIQeTkn8eGOb3d6lSeHhCB14jeBmLalb0UpcWmL3bvB2Z00w80gQo2cEWHaZiqY1vTPOleRuln6zFsT9l20KDZlelAa4vIRNdxWZFeoVtAloCfpsbRCxJCtdpp0NJleFYVB2LT0n6Getgca0ekkAeNr6z4pDN6X9cbznBEfYzN8a0mSrIc8PMAJJEYPWof7tv7dYjUfG4LFWDSwnI07D1N2xzuY92_Oku9rpq9gXxK4GUQwPJphAQOwicf1b01_XwGqsvRvOabZqb3E6Pa27WgL6cWbjwtllb9ECo9qPkwo71iWD4oXT2UPmrrhYam5r4xqZlFdodYjPaUnqMXKuLg1J-utyemqsTKXwbs5Mw-p6WxYAhbqlgnl43M4oYnhOEefwdrpQUHOD5a29ZFINzDfJ8NqfIEZj6Ia1oO1CAAZh-5JicDwCQW06sU2AzviyT7IZcYxMvpHMA0Rj0Iw6GQZptBa9bDuKPiUBAeGCAqiBhccBV7gbBSEfDA91LKPvcjiXncmS327-mD2A5Q54Py5RjmKBOYkkrekqpTdsik5kdZ0RYxnIGEIot3C7zAaULADDYK7mEOX30iFcO6nW9yjs917-I0hrksodlgGNquG6CZES_99gfpfFOv1KwG75GnmpgKskcwS7HRlrQ3lFNq0igCe32086vLoX1h-Kpq1kXdaIDNdqmPrvT0fdu3ErjGGSbyjOmMIIoCSabhjTqqFMDEklqc21dfaDVbNgpzVgfj4-uEXIp-T6iVxrOKuJmmefeYELg6KksxBDujGZSe4Z51yEb00t_jKsO3gLJORO_A1qz-51VO0U10myLfwsaAmwGJmeUhjeT3hpzgW-lpG-Rnz3O91-Z-MsXByEtTqZM3rX72_6hFJIKDVASL-lDobl2bbj2Uyz6avgrWUi5VqT0-snFyKRxAyKsHkB1Y4fYqOd2Jk6DwyIxcnSkmkEUJPjQaZEdvsBPXrKLq8gaGyNnmuDn4Qe0_wdOan8TFg1u84TfV7Db8mMc42os9853nmPqYhpniIFO2mr5kxMmXJqKlUrofxYYewvdicTk50jsz0sYp2OTogPn_LT4NAPyOT7et00vLFyJmWAWzIE7O_ZHme0E4ur_xa5KId9svSznTwiD9_mAnRMX=s1024-rj?authuser=1',
  },
  {
    id: 2,
    icon: (
      <svg width="40" height="40" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
         <rect x="10" y="10" width="30" height="30" stroke="#e2ad1a" strokeWidth="2"/>
         <line x1="10" y1="10" x2="40" y2="40" stroke="#e2ad1a" strokeWidth="2"/>
      </svg>
    ),
    headlinePart1: "Durable",
    headlineHighlight: "Industrial Design",
    headlinePart2: "Built to Last",
    description: "Discover our exclusive collection of heavy-duty metal wardrobes and racks. We combine raw steel materials with refined finishing techniques to create furniture that is as robust as it is beautiful.",
    image: "https://lh3.googleusercontent.com/rd-gg-dl/ABS2GSky2LLqI8nRRmlbQHrLatCT5b-wvNHpCSQp457di0rIbnahoBMM7fTULWSZ2KHZgv2tskHpoZHBRnDttDtvpcChLWQK5Uypg_o8p6aa3b0E4Irk48SMeIbvfpQ-gNyJD2RkThH6HvXSbZxtCpNLUXvcK2C5dBMdnbFb0gMhsOS0KQdzndo_WN-a82PBbQs7TBRZ7ajxZK4u6_PIOnBzA9x-hRnxJR-phJmGCKyLrafty1Av6pn0Uh05EHj_XPobZTYz952Wn72Wx00pzvliehtTzCElpuyZTZex52yPWNBFIp-xn5xR4qgabfN_1tCYSnl96aJfTkVF8kJMzWGhwjvSkiIulB0_ybVfZE5wzYp13S4QHANeNeFdOvuzzXXeEzQAoOwZIIhkOtIDG6mdikY6QEzQ4cJxJrthN8Xo7ZjkEkFkP29d5z4MF8xSnTrw1Xnc3F72FENypAfWomk4I9FWaq9eh9mF-4XbY2cUzLhjXn9N7lAjM3dJgW7dlPFZJmdbsCzgo24CZB1OzI99-0gxcatcdiyPtlv8rdXa9s1l7ivwMFffxy5ZoH4Rg4DlSRFeg4qQqARMotoEi5KUspUp8FxEGfJsURXRkSUBt7Cz0URKhsStYOvFau3Mg-Gq5cKDHx4rWvfI6rIamNWdG0Y3ZWmas9ssQ1T3mrocn72EfGuJhjME91yYKRb0FQ7Pif6z3rTe1v1_ySirmLrDMLKImauJDCEL-8-UqcjdeREgyP6d0Avja_ZJYbkjfA8G1IJqiNv-NPf13dIIP4Pw75Rx9dDbwK4M6RMUYgiQEETPb3WNO76hElG2Y8qy7aEoydY-4Kq9MmumNayNhH2qxbRXLb6i_q41kz2M2IBJpoV-i5uv36NHd5_Mia0MWCNLYJwKRwIl2zmM-mlHwTscml8FVT_S__11Cc43cTD6klnzXIN2uud1Xna09ELbjnS1Fq3qCibubqluEvH_nr7MYeK5eOGDVzEW0KxyE--3D_7JeIICzT31r0pwjeHv6xG_XxrhVRwK7KcS-vjeuu14MGzBhbKA50Zoe3dObfWwkygAn12h6dmMX-FmbZbqHYaAg_NnkllN-NPayBveKlYJjFCd80cNx9Yqf_5Nt9gdKGcHvkD0IrRBbET5a7-kkvVmkMDmPRayK1PIwvnO-Rc9WXYilyp7YGRepW-Eb5nQa9JEyFD1N8QyxWiBmF6szKIXOQur0_yZMKuUIa7S69dSaU41sOL-=s1024-rj?authuser=1",
  },
];


const HeroSlider = () => {
  const swiperRef = useRef(null);

  return (
    <section className="hero-slider-section">
      <Swiper
        ref={swiperRef}
        modules={[Autoplay, Pagination, EffectFade, Navigation]}
        effect={'fade'}
        fadeEffect={{ crossFade: true }}
        speed={1000} 
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true, dynamicBullets: true }}
        loop={true}
      >
        {sliderData.map((slide:any) => (
          <SwiperSlide key={slide.id}>
            <Container>
              <Row className="align-items-center hero_slide_height">
                <Col lg={6} className="ps-lg-5">
                  <div className="hero-content-wrapper">
  
                    <div className="mb-4 animate-target delay-1">
                      {slide.icon}
                    </div>

          
                    <h1 className="hero-headline animate-target delay-2">
                      {slide.headlinePart1} <br />
          
                      <span className="text-primary headline-highlight">
                        {slide.headlineHighlight}
                      </span> <br />
                      {slide.headlinePart2}
                    </h1>

                    
                    <p className="hero-description animate-target delay-3">
                      {slide.description}
                    </p>

                    
                    <div className="d-flex flex-wrap gap-3 animate-target delay-4">
                    
                      <Button 
                        className="bg-primary border-0 rounded-pill px-5 py-3 fw-bold shadow-sm"
                        style={{ transition: 'transform 0.2s' }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                      >
                        Shop Now
                      </Button>
                      
                  
                      <Button 
                        variant="outline-dark" 
                        className="rounded-pill px-5 py-3 fw-bold"
                      >
                        See Collection
                      </Button>
                    </div>
                  </div>
                </Col>

                <Col lg={6} className="h-100">
                   <div  style={{maxHeight:"10px"}}  className="image-container rounded-4 animate-target delay-2">
                      <img 
                        src={slide.image} 
                        alt={slide.headlineHighlight} 
                        className="bg-image-cover"
                      />
                   </div>
                </Col>
              </Row>
            </Container>
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
};

export default HeroSlider;