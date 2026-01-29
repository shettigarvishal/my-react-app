function UserGreeting({isLogged=false,username="guest"}){ //without props we writing for the purpose that we can directly pass the default value
    if (isLogged){
        return <h2 className="welcome-message">welcome {username}</h2>
    }
    else
    {
        return <h2 className="login-message">Please login to continue</h2>
    }

}
export default UserGreeting