import React, { useEffect , useState } from 'react'

const Fetching = () => {
    const [users , setUsers] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((res) => res.json())
            .then((data) => setUsers(data))
            .catch((err) => console.log(err));
    }, []);

  return (
    <div>
        <h1>User List</h1>
        {users.map((user) => (
            <div key={user.id}>
                <p>Username:{user.username}</p>
                <p>Email:{user.email}</p>
            </div>
        ))}
    </div>
  )
}

export default Fetching 