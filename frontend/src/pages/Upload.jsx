
//Forms and Uploading Data to Database

function Upload(){

    const handleSubmit = async (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);

  try {
    const response = await fetch('http://127.0.0.1:8000/upload/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(formData)),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Server error:', response.status, errorText);
      alert(`Error ${response.status}: Check console for details`);
      return;
    }

    const result = await response.json();
    alert(result.message);
    e.target.reset();
  } catch (error) {
    console.error('Network/CORS error:', error);
    alert('Failed to connect to Django backend. Is runserver running?');
  }
};



    return(
        
        <div>
            <h1>Upload Product</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Corrupti similique eum placeat non in sapiente magnam aliquam corporis, cupiditate veniam minima cumque totam laudantium doloribus rerum adipisci ratione officia maxime.
            Beatae, quae inventore doloremque sequi, iure dolore culpa quis numquam repudiandae praesentium error. Est libero quidem delectus nobis accusantium placeat amet quos consectetur nam fugit. Voluptas quasi porro vero minus?</p>

            <br /><br />

            <form action="" onSubmit={ handleSubmit }  >

                <legend>Product Information</legend>

                <div className="mb-3">
                    <label htmlFor="name" className='form-label'>Product Name</label>
                    <input type="text" name="name"id="name" className='form-control'  placeholder="Enter name" required />
                </div>

                <div className="mb-3">
                    <label htmlFor="quantity" className='form-label'>Quantity</label>
                    <input type="number" name="quantity" id="quantity" className='form-control'  placeholder="e.g 1" required />
                </div>

                <div className="mb-3">
                    <label htmlFor="price" className='form-label'>Price</label>
                    <input type="number" name="price" id="price" className='form-control'  placeholder="e.g 10.99" required />
                </div>

                <div className="mb-3">
                    <label htmlFor="description" className='form-label'>Product Description</label>
                    <textarea name="description"  id="description" className='form-control' cols="30" rows="10"></textarea>
                </div>
               

               <button type="submit" className='btn btn-primary'>Upload Product</button>
                
            </form>

        </div>
    );
}

export default Upload;