// import Header from "./Header"
// import Footer from "./Footer";
// import Food from "./Food";
// import Card from "./Card";
// import Button from "./Button";
// import Student from "./Student";
import UserGreeting from "./UserGreeting";
function App() {
  return (
    <>
      {/* {/* <Header></Header>
    <Food/>
    <Footer/> 
    <Card/> 
      <Button />*/}
      {/* <Student name="vishal" age={30} isStudent={true}/>
      <Student name="vinay" age={20} isStudent={false}/>
      <Student name="vijay" age={10} isStudent={true}/>
      <Student/> */}
<UserGreeting isLogged={true} username="vishal"/>
    </>
  );
}

export default App;
