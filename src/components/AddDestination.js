import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function AddDestination() {
    const [location, setLocation] = useState('')
    const [duration, setDuration] = useState('')
    const [description, setDescription] = useState('')
    const [image, setImage] = useState('')


    function handleSubmit(e){
        e.preventDefault()
        
        // create a new destination object
        const newDestination = {location, duration, description, image}

        fetch('http://localhost:8000/destinations', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newDestination)
        })
            .then(res=>res.json())
            .then(data=>{
                console.log('Destination added successfully');
                setLocation('');
                setDuration('');
                setDescription('');
                setImage('')
            })
            .catch(err=>console.error(err))
    }

    return (
        <div>
            <Form onSubmit={handleSubmit} >
                <label>Location</label><br/>
                <input type='text' value={location} onChange={e=>setLocation(e.target.value)} />
                <br/>
                <label>Duration</label><br/>
                <input type='text' value={duration} onChange={e=>setDuration(e.target.value)} /> <br/>
                <label>Description</label><br/>
                <input type='text' value={description} onChange={e=>setDescription(e.target.value)} /><br/>
                <label>Image URL</label><br/>
                <input type='url' value={image} onChange={e=>setImage(e.target.value)} /><br/>
                


                <button type='submit'>Submit</button>
                
            </Form>
        </div>
    )
}

export default AddDestination