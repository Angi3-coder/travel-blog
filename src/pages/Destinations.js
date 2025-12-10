import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Destinations() {
  // state
  const [destinations, setDestinations] = useState([]) // react hook - initial


  useEffect(() => {
    fetch("http://localhost:8000/destinations")
      .then(res => res.json())
      .then(data => setDestinations(data))
      .catch(err => console.error(err))
  })

  // if (){} else ()
  // condition ? code : code 


  return (
    <div>
      <h2>Travel destinations</h2>
      <div className='container'>

        {destinations ? (
          <div>
            {destinations.map(dest => (

              <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src={dest.image} />
                <Card.Body>
                  <Card.Title>{dest.location}</Card.Title>
                  <Card.Text>
                    {dest.description}
                  </Card.Text>
                  <Card.Text>
                    Duration: {dest.duration}
                  </Card.Text>
                </Card.Body>
              </Card>
            ))}
          </div>
        ): (
          <p>No Destinations</p>
        )}
      </div>
    </div>
  )
}

export default Destinations