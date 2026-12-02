
//Internal CSS

function About(){

  const headingStyles = {
    color: "yellow", 
    fontWeight: "bold",
    fontSize: "30px"
    
  }

  const paragraphStyles = {
    fontStyle: "italic"

  }


  const imageStyles = {
    width: "400px",
    height: "300px",
    borderRadius: "10px"
  }
   return(

    <div>
      <h1 style={headingStyles}><marquee behavior="" direction="">About Us</marquee></h1>
      <br /><br />
      <p style={paragraphStyles}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus cupiditate quas inventore placeat voluptate, mollitia et doloribus delectus omnis animi sit harum? Totam nesciunt ea commodi, ex possimus autem minima?
      Blanditiis earum unde ex quasi id laudantium commodi quibusdam sed recusandae, officia facilis architecto, dolor alias nullautt delectus possimus! Odit praesentium aut, fugiat velit optio odio dolor consequatur voluptatem expedita?</p>
      <br /><br />

      <img src="images/car4.png" alt="" style={imageStyles} />

    </div>

   );

}

export default About;