import Nav from './Nav'
import HomeDiv from './HomeDiv'
import WelcomeCom from './WelcomeCom'
import HomeFouter from './HomeFouter'
import Experience from './Experience'
import AboutUs from './AboutUs'
import ContactUs from './ContactUs'

function Homepage()
{   
    return(
        <>
        <Nav/>
        <HomeDiv/>
        <WelcomeCom/>
        <Experience/>   
        <AboutUs/>
        <ContactUs/>
        <HomeFouter/>
        </>

    );
}

export default Homepage