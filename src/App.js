import React from 'react'
import NavBar from './Components.js/NavBar'
import Name from './Components.js/Name'
import Description from './Components.js/Description'
import Price from './Components.js/Price'
import Image from './Components.js/Image'
import { Button, Card } from 'react-bootstrap'

const App = () => {
  let firstName = "Yessine"

  return (
    <div>
      <NavBar />
    {firstName && <img
      style={{width: "100px", borderRadius:"50px", border: "3px solid lightgreen", display: "block", margin:"auto"}}
        src="https://scontent.fnbe1-2.fna.fbcdn.net/v/t39.30808-6/522631853_24219874210975320_7053642389515366679_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=if5KdUdiCeEQ7kNvwHy5L10&_nc_oc=Adm4MkXF0jM8BmK1FYT2CuR5qvHRsBFPY3waPV-kVsoYylVJyXEDKoMu_orELZE5YK4&_nc_zt=23&_nc_ht=scontent.fnbe1-2.fna&_nc_gid=AAwTVuDDE802eXWj3BE5Ug&oh=00_AfoK0l2ibRV8AJ-zc6fISdn67eWUUGhb3SRz4a_yIIRDoQ&oe=696F260F"
        alt=""
      />}
      <h1 className="container d-flex justify-content-center my-3">
        Hello {firstName ? firstName : "there!"}
      </h1>

      <div className="container d-flex justify-content-center my-5">
        <Card style={{ width: "18rem" }}>
          <Image />
          <Card.Body>
            <Card.Title>
              {" "}
              <Name />
            </Card.Title>
            <Card.Text>
              <Description />
            </Card.Text>
            <Card.Text>
              <Price />
            </Card.Text>
            <Button variant="dark">Go somewhere</Button>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}

export default App