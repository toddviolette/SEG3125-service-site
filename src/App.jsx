import "./App.css";
import { useState } from "react";

function App() {
  const [booking, setBooking] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  const [confirmed, setConfirmed] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setBooking({
      ...booking,
      [name]: value,
    });
  };

  const formComplete =
    booking.name &&
    booking.phone &&
    booking.service &&
    booking.date &&
    booking.time;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formComplete) {
      setConfirmed(true);
    }
  };

  const timeOptions = [];
  for (let hour = 9; hour <= 17; hour++) {
    for (let minute = 0; minute < 60; minute += 20) {
      const period = hour >= 12 ? "PM" : "AM";
      const displayHour = hour > 12 ? hour - 12 : hour;
      const displayMinute = minute.toString().padStart(2, "0");

      timeOptions.push(`${displayHour}:${displayMinute} ${period}`);
    }
  } 

  timeOptions.push("6:00 PM");

  return (
    <>
      <nav className="custom-navbar fixed-top">
        <div className="container">

          <div className="row align-items-center w-100">

            <div className="col-5 d-flex justify-content-evenly">
              <a href="#home" className="nav-link">Home</a>
              <a href="#services" className="nav-link">Services</a>
            </div>

            <div className="col-2 text-center">
              <img src="/logo.png" className="nav-logo"/>
            </div>

            <div className="col-5 d-flex justify-content-evenly">
              <a href="#about" className="nav-link">About us</a>
              <a href="#booking" className="nav-link">Booking</a>
            </div>
          </div>
        </div>
      </nav>

      <section id="home" className="intro-section">
        <div className="container">
          <div className="row align-items-center text-center">

            <div className="col-md-3">
              <div className="intro-feature mb-5 top-left">
                <i className="bi bi-scissors"></i>
                <p>Expert Barbers</p>
              </div>

              <div className="intro-feature">
                <i className="bi bi-calendar-event"></i>
                <p>Flexible Scheduling</p>
              </div>
            </div>

            <div className="col-md-6 intro-center">
              <img src="/logo.png" className="intro-logo" />
              <p className="intro-tagline">Book your appointment today!</p>
              <a href="#booking" className="book-btn">Book now!</a>
            </div>

            <div className="col-md-3">
              <div className="intro-feature mb-5 top-right">
                <i className="bi bi-geo-alt-fill"></i>
                <p>Prime Location</p>
              </div>

              <div className="intro-feature">
                <i className="bi bi-stars"></i>
                <p>Multiple Services</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section id="services" className="services-section">
        <div className="container">

          <div className="text-center mb-5">
            <h2 className="services-title">Our Services</h2>
            <p className="services-description">
              Explore our barbering services and find the style that's right for you.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <div className="service-card">
                <h3>Haircuts</h3>

                <div className="service-item">
                  <span>Basic Cut</span>
                  <span>$25</span>
                </div>

                <div className="service-item">
                  <span>Senior Cut</span>
                  <span>$22</span>
                </div>

                <div className="service-item">
                  <span>Kids Cut</span>
                  <span>$20</span>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="service-card">
                <h3>Fades & Tapers</h3>

                <div className="service-item">
                  <span>Taper Fade</span>
                  <span>$30</span>
                </div>

                <div className="service-item">
                  <span>Mid Fade</span>
                  <span>$32</span>
                </div>

                <div className="service-item">
                  <span>Skin Fade</span>
                  <span>$35</span>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="service-card">
                <h3>Beard Services</h3>

                <div className="service-item">
                  <span>Beard Trim</span>
                  <span>$15</span>
                </div>

                <div className="service-item">
                  <span>Line Up</span>
                  <span>$10</span>
                </div>

                <div className="service-item">
                  <span>Full Beard Shaping</span>
                  <span>$20</span>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="service-card">
                <h3>Premium Services</h3>

                <div className="service-item">
                  <span>Hair & Beard</span>
                  <span>$40</span>
                </div>

                <div className="service-item">
                  <span>Hot Towel Treatment</span>
                  <span>$15</span>
                </div>

                <div className="service-item">
                  <span>Full Package</span>
                  <span>$50</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-md-6">
              <h2 className="about-title">About Us</h2>
              <p className="about-text">
                Vintage Cuts Collective is a modern barbershop inspired by classic
                grooming traditions. We provide clean haircuts, detailed fades, beard
                grooming, and premium barbering services in a welcoming environment.
              </p>
              <p className="about-text">
                Our goal is to make booking simple while giving clients the information
                they need to choose the right service before their appointment.
              </p>
            </div>

            <div className="col-md-6">
              <div className="contact-card">
                <h3>Contact Information</h3>

                <p><i className="bi bi-geo-alt-fill"></i> 123 Barber Street, Ottawa, ON</p>
                <p><i className="bi bi-telephone-fill"></i> (705) 444-9999</p>
                <p><i className="bi bi-envelope-fill"></i> vintagecuts@uottawa.ca</p>
                <p><i className="bi bi-clock-fill"></i> Monday - Saturday: 9:00 AM - 6:00 PM</p>

                <hr/>

                <p className="designer-credit">
                  Site designer:  Todd Violette
                </p>
                <p className="designer-credit">
                  Contact information for web design inquiries:  tviol075@uottawa.ca
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section id="booking" className="booking-section">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="booking-title">
              Book Your Appointment
            </h2>

            <p className="booking-description">
              Fill out the form below to reserve your appointment.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6">
              {!confirmed ? (
                <div className="booking-card">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">
                        Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={booking.name}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        className="form-control"
                        name="phone"
                        value={booking.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          Date
                        </label>
                        <input
                          type="date"
                          className="form-control"
                          name="date"
                          value={booking.date}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          Time
                        </label>
                        <select
                          className="form-select"
                          name="time"
                          value={booking.time}
                          onChange={handleChange}
                        >
                          <option value="">Select a Time</option>

                          {timeOptions.map((time) => (
                            <option key={time} value={time}>
                              {time}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="form-label">
                        Service Type
                      </label>

                      <select
                        className="form-select"
                        name="service"
                        value={booking.service}
                        onChange={handleChange}
                      >
                        <option value="">
                          Select a Service
                        </option>
                        <option value="Basic Cut">
                          Basic Cut
                        </option>
                        <option value="Senior Cut">
                          Senior Cut
                        </option>
                        <option value="Kids Cut">
                          Kids Cut
                        </option>
                        <option value="Taper Fade">
                          Taper Fade
                        </option>
                        <option value="Mid Fade">
                          Mid Fade
                        </option>
                        <option value="Skin Fade">
                          Skin Fade
                        </option>
                        <option value="Beard Trim">
                          Beard Trim
                        </option>
                        <option value="Hair & Beard Package">
                          Hair & Beard Package
                        </option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="btn booking-btn w-100"
                      disabled={!formComplete}
                    >
                      Confirm Booking
                    </button>
                  </form>
                </div>

              ) : (

                <div className="confirmation-card">
                  <i className="bi bi-check-circle confirmation-icon"></i>
                  <h3>
                    Booking Confirmed!
                  </h3>
                  <h5 className="confirmation-subtitle">
                    Appointment Details:
                  </h5>

                  <div className="confirmation-details">
                    <p>
                      <strong>Name:</strong> {booking.name}
                    </p>

                    <div className="confirmation-row">
                      <p>
                        <strong>Date:</strong> {booking.date}
                      </p>

                      <p>
                        <strong>Time:</strong> {booking.time}
                      </p>
                    </div>

                    <p>
                      <strong>Service Type:</strong> {booking.service}
                    </p>
                  </div>

                  <button
                    className="btn booking-btn mt-4"
                    onClick={() => {
                      setConfirmed(false);
                      setBooking({
                        name: "",
                        phone: "",
                        service: "",
                        date: "",
                        time: "",
                      });
                    }}
                  >
                    Book Another Appointment
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

    </>
  );
}

export default App;