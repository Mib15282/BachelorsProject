// src/main/java/.../config/MockDataLoader.java
package com.Licenta.Backend.config;

import java.time.LocalDate;
import java.util.List;

import com.Licenta.Backend.Invites.model.Invitation;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;


import com.Licenta.Backend.Invites.model.User;
import com.Licenta.Backend.Invites.repository.InvitationRepository;

@Configuration
public class MockDataLoader {

    @Bean
    CommandLineRunner loadMockInvites(InvitationRepository repo) {
        return args -> {
            if (repo.count() == 0) {          // evităm dublurile la restart
                Invitation inv1 = new Invitation();
                inv1.setEventDate(LocalDate.of(2025, 7, 15));
                inv1.setTemplateUrl("assets/presetTemplates/template1.jpg");
                inv1.setText("Vă așteptăm la petrecere!");
                inv1.setInviteList(List.of(
                        new User("Ana Ionescu", "ana@email.com"),
                        new User("Radu Popescu", "radu@email.com")
                ));

                Invitation inv2 = new Invitation();
                inv2.setEventDate(LocalDate.of(2025, 8, 1));
                inv2.setTemplateUrl("assets/presetTemplates/template2.jpg");
                inv2.setText("Sărbătorim împreună!");
                inv2.setInviteList(List.of(
                        new User("Maria Georgescu", "maria@email.com")
                ));

                repo.saveAll(List.of(inv1, inv2));
            }
        };
    }
}
