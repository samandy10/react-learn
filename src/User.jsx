function User({user}){
    return (
        <div>
            <hr/>
            <h1>{user.name}</h1>
            <h2>{user.age}</h2>
            <h3>{user.email}</h3>
        </div>
    )
}

export default User;