type UserRole = "attendee" | "organizer";

export interface SignUpUser {
     name: string;
     email: string;
     password: string;
     role: UserRole;
}

export interface SignInUser {
     email: string;
     password: string;
}
