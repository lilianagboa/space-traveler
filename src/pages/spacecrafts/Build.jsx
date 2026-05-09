import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { craftAdded } from './SpaceCraftsSlice';

import PropTypes from 'prop-types';

const FormField = ({ label, id, error, children }) => (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <span className="field-error">{error}</span>}
    </div>
  );
  
  FormField.propTypes = {
    label: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    error: PropTypes.string,
    children: PropTypes.node.isRequired,
  };


export default function Build() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [fields, setFields] = useState({ name: "", capacity: "", description: "", picture: "" });
    const [errors, setErrors] = useState({});
    const [submitError, setSubmitError] = useState(null);

    const [name, setName] = useState('');
    const [capacity, setCapacity] = useState('');
    const [description, setDescription] = useState('');
    const [picture, setPicture] = useState('');

    const onNameChanged = e => setName(e.target.value);
    const onCapacityChanged = e => setCapacity(e.target.value);
    const onDescriptionChanged = e => setDescription(e.target.value);
    const onPictureChanged = e => setPicture(e.target.value);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFields((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
      };
    
      const validate = () => {
        const newErrors = {};
        if (!fields.name.trim()) newErrors.name = "Spacecraft name is required.";
        if (!fields.capacity || fields.capacity <= 0)
          newErrors.capacity = "Capacity must be a positive number.";
        if (!fields.description.trim()) newErrors.description = "Description is required.";
        if (!fields.picture.trim()) newErrors.picture = "Picture URL is required.";
        else {
          try { new URL(fields.picture); }
          catch { newErrors.picture = "Please enter a valid URL."; }
        }
        return newErrors;
      };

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

