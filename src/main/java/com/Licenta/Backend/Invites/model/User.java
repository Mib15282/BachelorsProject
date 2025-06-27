package com.Licenta.Backend.Invites.model;

import jakarta.persistence.*;
import lombok.Data;

@Data

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String email;

    @Override
    public String toString() {
        return "User(nume=" + name + ", mail=" + email + ")";
    }

    public String getName() {
        return name;
    }

    public void setName(String nume) {
        this.name = nume;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String mail) {
        this.email = mail;
    }


        public User() {}
        public User(String name, String email) {
            this.name = name;
            this.email = email;
        }

}
