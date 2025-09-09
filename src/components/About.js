import Profile from "./Profile";
import ProfileClass from "./ProfileClass";

const About = () => {
    return (
        <div>
            <h1 style={{ textAlign:"center" }}>About pages</h1>
            <Profile name="Chandrkesh Kushwaha" email="chandrkesh@gmail.com" address="Bharhe chaura bhatni deoria uttar pradesh pin (274701)"/>
            <ProfileClass city="Gorakhpur" state="Uttar Pradesh" countery="India"/>
        </div>
    )
}

export default About;