import React from "react";
import UserList from "../components/User/UserList";
import { UserForm } from "../components/User/UserForm";

export const User = () => {
    return (
        <>
            <UserForm />
            <UserList />
        </>
    )
}