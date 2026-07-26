import React, { use } from 'react';

const Users = ({ usersPromise }) => {

    const users = use(usersPromise);
    console.log(users)

    const handleAddUsers = (e) => {
        e.preventDefault();
        const name = e.target.name.value
        const email = e.target.email.value
        console.log(name, email)
    }
    return (
        <div>
            <div>
                <h1>Add a user</h1>
                <form onSubmit={handleAddUsers}>
                    <input type="text" name="name" id="" />
                    <br />
                    <input type="email" name="email" id="" />
                    <br />
                    <button>add</button>
                </form>
            </div>
            <div>
                {
                    users.map(user => <p key={user.id}>{user.name} Email:{user.email}</p>)
                }
            </div>
        </div>
    );
};

export default Users;