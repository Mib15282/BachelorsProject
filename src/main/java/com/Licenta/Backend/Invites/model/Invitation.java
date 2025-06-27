package com.Licenta.Backend.Invites.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@Entity
public class Invitation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Folosim un tabel secundar „invitation_users” pentru lista embeddable User
     */
    @ManyToMany(fetch = FetchType.EAGER,
            cascade = { CascadeType.PERSIST, CascadeType.MERGE })   // ← salvează automat user-ii noi
    @JoinTable(name = "invitation_users",
            joinColumns = @JoinColumn(name = "invitation_id"),
            inverseJoinColumns = @JoinColumn(name = "user_id"))
    private List<User> inviteList = new ArrayList<>();


    private String templateUrl;

    @Column(columnDefinition = "TEXT")
    private String text;

    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate eventDate;

    @Override
    public String toString() {
        return "Invitation(id=" + id +
                ", inviteList=" + inviteList +
                ", templateUrl=" + templateUrl +
                ", text=" + text +
                ", eventDate=" + eventDate + ")";
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public List<User> getInviteList() {
        return inviteList;
    }

    public void setInviteList(List<User> inviteList) {
        this.inviteList = inviteList;
    }

    public String getTemplateUrl() {
        return templateUrl;
    }

    public void setTemplateUrl(String templateUrl) {
        this.templateUrl = templateUrl;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public LocalDate getEventDate() {
        return eventDate;
    }

    public void setEventDate(LocalDate eventDate) {
        this.eventDate = eventDate;
    }
}
