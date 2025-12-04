import React from 'react'

const Contactus = () => {
    return (
        <>
            <div>
                <form method='post' class='form' action={'your form is submited'}>
                    <div class='form-item'>
                    First Name : <input type='text' placeholder='Firstname' /><br />
                    SecoundName :  <input type='text' placeholder='Lastname' /><br />
                    Age :        <input type='number' placeholder='Age' /><br />
                    Number : <input type="number " placeholder='number' /> <br />
                    Description : <input typr="Discrition" placeholder='description' /><br />
                    
                    </div>
                    <button type='submit'>SUBMIT</button>

                </form>
            </div>
        </>

    )
}

export default Contactus