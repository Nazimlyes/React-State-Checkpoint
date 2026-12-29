import React, { Component } from 'react';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: 'Ada Lovelace',
        bio: 'Mathematician and writer recognized for early work on Charles Babbage’s Analytical Engine.',
        imgSrc: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
        profession: 'Computer Programmer & Mathematician'
      },
      shows: false,
      secondsSinceMounted: 0
    };
    this.intervalId = null;
  }

  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        secondsSinceMounted: prevState.secondsSinceMounted + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows
    }));
  };

  render() {
    const { Person, shows, secondsSinceMounted } = this.state;

    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f1f5f9',
          padding: '24px',
          fontFamily: 'Arial, sans-serif'
        }}
      >
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            padding: '28px',
            maxWidth: '420px',
            width: '100%',
            boxShadow: '0 10px 25px rgba(15, 23, 42, 0.1)',
            textAlign: 'center'
          }}
        >
          <h1 style={{ marginTop: 0, fontSize: '1.6rem', color: '#0f172a' }}>
            Profile Toggle
          </h1>

          <p style={{ color: '#475569', marginBottom: '18px' }}>
            Time since mounted: <strong>{secondsSinceMounted}s</strong>
          </p>

          <button
            type="button"
            onClick={this.toggleShow}
            style={{
              backgroundColor: '#2563eb',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 18px',
              fontSize: '1rem',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          {shows && (
            <div
              style={{
                marginTop: '24px',
                paddingTop: '20px',
                borderTop: '1px solid #e2e8f0'
              }}
            >
              <img
                src={Person.imgSrc}
                alt={Person.fullName}
                style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  marginBottom: '14px'
                }}
              />
              <h2 style={{ margin: '0 0 6px', fontSize: '1.3rem', color: '#0f172a' }}>
                {Person.fullName}
              </h2>
              <p style={{ margin: '0 0 10px', color: '#2563eb', fontWeight: '600' }}>
                {Person.profession}
              </p>
              <p style={{ margin: 0, color: '#334155', lineHeight: 1.5 }}>
                {Person.bio}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default App;
