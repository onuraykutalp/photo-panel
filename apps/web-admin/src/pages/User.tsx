import React from "react";
import UserList from "../components/User/UserList";
import { UserForm } from "../components/User/UserForm";

export const User = () => {
    return (
        <div>
            <h1>Kullanıcılar</h1>
            <UserForm />
            <UserList />
        </div>
    )
}