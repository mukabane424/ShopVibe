
//External CSS and Bootstrap styling 

import '../css/Contact.css';

function Contact(){

    return(

        <div>

            <h1>Contact Us!</h1>
            <p className="fw-bold">Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia ducimus iusto officiis voluptate dicta! Tempora officiis quia quos, quae qui fugiat labore dolorem eveniet ipsa iste optio aspernatur error praesentium.
            Velit soluta perspiciatis voluptates natus animi iste expedita. Iusto nam tenetur nisi perferendis ratione reprehenderit hic officiis temporibus, nemo quidem voluptatem culpa, magni minus aut praesentium sed exercitationem provident! Laborum.</p>
            <br /><br />

            <img src="images/car5.png" alt="" />
            <br /><br />

            

            <table className="table table-bordered">

                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Accomodation</th>
                    <th>Payment</th>
                </tr>

                <tr>
                    <td>Samuel Todd</td>
                    <td>samuel@gmail.com</td>
                    <td>+254 712 345 678</td>
                    <td>Yes</td>
                    <td>Pending</td>
                </tr>

                <tr>
                    <td>Aurora Snow</td>
                    <td>aurora@gmail.com</td>
                    <td>+254 712 345 678</td>
                    <td>Yes</td>
                    <td>Paid</td>
                </tr>

                <tr>
                    <td>Lana Del Rey</td>
                    <td>lana@gmail.com</td>
                    <td>+254 712 345 678</td>
                    <td>Yes</td>
                    <td>Paid</td>
                </tr>

                <tr>
                    <td>Bella Poarch</td>
                    <td>bella@gmail.com</td>
                    <td>+254 712 345 678</td>
                    <td>No</td>
                    <td>Pending</td>
                </tr>

                <tr>
                    <td>Jennifer Lawrence</td>
                    <td>jennifer@gmail.com</td>
                    <td>+254 712 345 678</td>
                    <td>Yes</td>
                    <td>Paid</td>
                </tr>

            </table>
        </div>
    );
}

export default Contact;