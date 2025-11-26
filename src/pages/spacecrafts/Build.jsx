import { useState } from 'react';
import { useDispatch } from 'react-redux';

import { craftAdded } from './SpaceCraftsSlice';

export default function Build() {
    const dispatch = useDispatch();

    const [name, setName] = useState('');
    const [capacity, setCapacity] = useState('');
    const [description, setDescription] = useState('');
    const [picture, setPicture] = useState('');

    const onNameChanged = e => setName(e.target.value);
    const onCapacityChanged = e => setCapacity(e.target.value);
    const onDescriptionChanged = e => setDescription(e.target.value);
    const onPictureChanged = e => setPicture(e.target.value);

    const onSaveCraftClicked = () => {
        if (name && capacity && description && picture) {
            dispatch(
                craftAdded({
                    name, 
                    capacity, 
                    description, 
                    picture
                })
            );

            setName('');
            setCapacity('');
            setDescription('');
            setPicture('');
        }
    } 

    return (
        <section> 

            <form className="building-form" > 

                <label htmlFor="name" >Spacecraft Name:</label>
                <input 
                    type="text"
                    id="name"
                    name="name"
                    value={name}
                    onChange={onNameChanged}
                />

                <label htmlFor="capacity" >Capacity:</label>
                <input 
                    type="number"
                    id="capacity"
                    name="capacity"
                    value={capacity}
                    onChange={onCapacityChanged}
                />

                <label htmlFor="description">Description:</label>
                <textarea 
                    id="description"
                    name="description"
                    value={description}
                    onChange={onDescriptionChanged}
                />

                <label htmlFor="picture">Picture URL:</label>
                <input 
                    type="url"
                    id="picture"
                    name="picture"
                    value={picture}
                    placeholder="Enter image URL"
                    onChange={onPictureChanged}
                />
                {picture && (
                <img 
                    src={picture} 
                    alt="Preview" 
                    className="preview-image"
                    style={{ width: "200px", marginTop: "10px", borderRadius: "8px" }}
                />
                )}

                <button 
                    type="button"
                    onClick={onSaveCraftClicked}
                    > Save Spacecraft </button>
            </form>
        </section>
    )
} 

