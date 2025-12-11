import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import AddDestination from '../components/AddDestination';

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

  function handleDelete(id){
    fetch(`http://localhost:8000/destinations/${id}`, {
      method: 'DELETE'
    })
     .then(()=>{
        setDestinations(destinations.filter(dest=> dest.id !==id ))
     })
     .catch(err=>console.error(err))
  }


  return (
    <div>
      <AddDestination />
      <h2>Travel destinations</h2>
      <div className='container'>

        {destinations ? (
          <div style={{display: 'flex', flexWrap:'Wrap'}}>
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
                  <Button variant="success" onClick={()=>handleEdit(dest)}>Edit</Button>
                  <Button variant="danger" onClick={()=>handleDelete(dest.id)}>Delete</Button>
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