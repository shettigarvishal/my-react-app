//import style from '../Button/Button.module.css'

function Button(){
    const style={

  color: "white",
  borderRadius: "5px",
  padding: "10px 20px",
  cursor: "pointer",
  border: "none",
  backgroundColor: "hsl(200, 100%, 50%)"
    }
return(
     //<button className="button" >Click Me</button> //this is for external css
    // <button className={style.button} >Click Me</button> //this is for module based css
    <button className="button" style={style}>Click Me</button> //this is for inline css
);
}
export default Button